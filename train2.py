from ultralytics import YOLO
import cv2

# load trained model
model = YOLO("best2.pt")

# open webcam
cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()

    if not ret:
        break

    # run classification
    results = model(frame)

    # get predicted class
    top_class = results[0].names[results[0].probs.top1]
    confidence = results[0].probs.top1conf.item()

    label = f"{top_class} ({confidence:.2f})"

    # display prediction
    cv2.putText(frame, label, (20,40),
                cv2.FONT_HERSHEY_SIMPLEX, 1,
                (0,255,0), 2)

    cv2.imshow("Waste Classification", frame)

    # press q to exit
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()