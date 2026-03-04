import numpy as np

from ml.model_loader import load_model
from ml.preprocessing import preprocess_image


def _to_ai_score(raw_prediction: np.ndarray) -> float:
    output = np.asarray(raw_prediction).squeeze()

    if output.ndim == 0:
        ai_score = float(output)
    elif output.ndim == 1:
        if output.shape[0] == 1:
            ai_score = float(output[0])
        elif output.shape[0] >= 2:
            if np.isclose(float(output.sum()), 1.0, atol=1e-3):
                ai_score = float(output[-1])
            else:
                ai_score = float(output[0])
        else:
            raise ValueError("Unexpected model output shape.")
    else:
        raise ValueError("Unexpected model output dimensions.")

    return float(np.clip(ai_score, 0.0, 1.0))


def predict_image(image_bytes: bytes) -> tuple[str, float]:
    model = load_model()
    input_tensor = preprocess_image(image_bytes)

    # Direct call is often more compatible with legacy .h5 models than model.predict().
    raw_prediction = model(input_tensor, training=False)
    if hasattr(raw_prediction, "numpy"):
        raw_prediction = raw_prediction.numpy()

    ai_score = _to_ai_score(raw_prediction)

    if ai_score >= 0.5:
        return "AI Generated", ai_score

    return "Real Image", 1.0 - ai_score