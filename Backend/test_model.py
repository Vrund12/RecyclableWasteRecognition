import cv2
from model import load_model, predict

print("Loading model...")
model = load_model()
print("Model loaded successfully.")

# Read a test image if available, otherwise just use a blank frame
# porsche.jpg and waste.webp are in exactly the parent folder
frame = cv2.imread("porsche.jpg")
if frame is None:
    print("Warning: Could not read test image, using a blank frame.")
    import numpy as np
    frame = np.zeros((480, 640, 3), dtype=np.uint8)

print("Running prediction...")
result = predict(model, frame)
print("Prediction Results:")
print(result)
