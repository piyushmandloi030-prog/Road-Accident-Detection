
from ultralytics import YOLO
import cv2
import os

# Load pretrained YOLO model
model = YOLO("yolov8n.pt")

# COCO vehicle class IDs
VEHICLE_CLASSES = {
    1: "motorcycle",
    2: "car",
    3: "motorcycle",  # COCO class 3 is motorcycle? See note below.
    5: "bus",
    7: "truck"
}

# Image path
image_path = "traffic.jpg"

# Read image
image = cv2.imread(image_path)

if image is None:
    print("Error: Image not found!")
    exit()

# Run YOLO detection
results = model(image)

vehicle_counts = {
    "car": 0,
    "motorcycle": 0,
    "bus": 0,
    "truck": 0
}

for result in results:
    for box in result.boxes:

        class_id = int(box.cls[0])
        confidence = float(box.conf[0])

        if class_id in [2, 3, 5, 7]:
            label = model.names[class_id]

            if label in vehicle_counts:
                vehicle_counts[label] += 1

            x1, y1, x2, y2 = map(int, box.xyxy[0])

            cv2.rectangle(
                image,
                (x1, y1),
                (x2, y2),
                (0, 255, 0),
                2
            )

            cv2.putText(
                image,
                f"{label} {confidence:.2f}",
                (x1, y1 - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 255, 0),
                2
            )

# Print results
print("\nVehicle Detection Results")
print("-------------------------")

total = 0

for vehicle, count in vehicle_counts.items():
    print(f"{vehicle}: {count}")
    total += count

print("-------------------------")
print("Total Vehicles:", total)

# Save output
cv2.imwrite("detected_output.jpg", image)

print("\nOutput saved as detected_output.jpg")
