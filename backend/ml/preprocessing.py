from io import BytesIO

import numpy as np
from PIL import Image, UnidentifiedImageError

TARGET_SIZE = (224, 224)


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    if not image_bytes:
        raise ValueError("No image data received.")

    try:
        image = Image.open(BytesIO(image_bytes)).convert("RGB")
    except UnidentifiedImageError as exc:
        raise ValueError("Invalid image file.") from exc

    image = image.resize(TARGET_SIZE)
    image_array = np.asarray(image, dtype=np.float32) / 255.0
    return np.expand_dims(image_array, axis=0)
