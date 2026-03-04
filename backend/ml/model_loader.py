import json
from functools import lru_cache
from pathlib import Path

import h5py
import tensorflow as tf

MODEL_FILENAME = "ai_detector.h5"


def resolve_model_path() -> Path:
    project_root = Path(__file__).resolve().parents[2]
    return project_root / "model" / MODEL_FILENAME


def _load_model_standard(model_path: Path) -> tf.keras.Model:
    try:
        return tf.keras.models.load_model(model_path, compile=False)
    except TypeError:
        # Older TF/Keras builds may not expose compile= on this call.
        return tf.keras.models.load_model(model_path)


def _read_h5_model_config(model_path: Path) -> dict:
    with h5py.File(model_path, "r") as h5_file:
        raw_model_config = h5_file.attrs.get("model_config")

    if raw_model_config is None:
        raise ValueError("Model file is missing model_config metadata.")

    if isinstance(raw_model_config, bytes):
        raw_model_config = raw_model_config.decode("utf-8")

    return json.loads(raw_model_config)


def _rebuild_from_h5_config(model_path: Path) -> tf.keras.Model:
    """
    Compatibility fallback for certain legacy/converted .h5 Sequential models
    that fail to deserialize cleanly in modern Keras.
    """
    model_config = _read_h5_model_config(model_path)
    outer_config = model_config.get("config", {})
    layers_config = outer_config.get("layers", [])

    if model_config.get("class_name") != "Sequential" or len(layers_config) < 2:
        raise ValueError("Fallback loader supports only Sequential .h5 models.")

    input_layer_cfg = {}
    functional_index = 0

    if layers_config[0].get("class_name") == "InputLayer":
        input_layer_cfg = layers_config[0].get("config", {})
        functional_index = 1

    functional_layer = layers_config[functional_index]
    if functional_layer.get("class_name") not in {"Functional", "Model"}:
        raise ValueError("Fallback loader expects a Functional backbone layer.")

    post_layers_config = layers_config[functional_index + 1 :]
    if not post_layers_config:
        raise ValueError("Fallback loader found no classifier layers after backbone.")

    backbone = tf.keras.Model.from_config(functional_layer["config"])

    batch_shape = (
        input_layer_cfg.get("batch_shape")
        or outer_config.get("build_input_shape")
        or [None, 224, 224, 3]
    )
    input_shape = tuple(batch_shape[1:]) if len(batch_shape) > 1 else (224, 224, 3)
    input_name = input_layer_cfg.get("name", "input_layer_1")

    inputs = tf.keras.Input(shape=input_shape, name=input_name)
    x = backbone(inputs)
    if isinstance(x, (list, tuple)):
        if not x:
            raise ValueError("Backbone returned an empty output list.")
        # Some deserialized Functional backbones return [tensor]; use the tensor.
        x = x[0]

    for layer_cfg in post_layers_config:
        class_name = layer_cfg.get("class_name")
        layer_config = layer_cfg.get("config", {})

        if class_name == "GlobalAveragePooling2D":
            layer = tf.keras.layers.GlobalAveragePooling2D.from_config(layer_config)
        elif class_name == "Dense":
            layer = tf.keras.layers.Dense.from_config(layer_config)
        elif class_name == "Dropout":
            layer = tf.keras.layers.Dropout.from_config(layer_config)
        else:
            raise ValueError(f"Unsupported layer in fallback loader: {class_name}")

        x = layer(x)

    rebuilt_model = tf.keras.Model(
        inputs=inputs,
        outputs=x,
        name=outer_config.get("name", "rebuilt_sequential"),
    )
    rebuilt_model.load_weights(model_path)
    return rebuilt_model


@lru_cache(maxsize=1)
def load_model() -> tf.keras.Model:
    model_path = resolve_model_path()

    if not model_path.exists():
        raise FileNotFoundError(
            f"Model file not found at {model_path}. Place ai_detector.h5 in the model directory."
        )

    try:
        return _load_model_standard(model_path)
    except Exception as standard_error:
        try:
            return _rebuild_from_h5_config(model_path)
        except Exception as fallback_error:
            raise RuntimeError(
                "Failed to load model using standard and compatibility loaders. "
                f"Standard error: {standard_error}. Fallback error: {fallback_error}."
            ) from standard_error
