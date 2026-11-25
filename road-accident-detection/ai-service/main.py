
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import cv2
import numpy as np
import base64

# Create FastAPI application
app = FastAPI(title="Road Accident Detection API")

# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load YOLO model once when server starts
model = YOLO("yolov8n.pt")

# COCO vehicle classes
VEHICLE_CLASSES = {
    2: "car",
    3: "motorcycle",
    5: "bus",
    7: "truck"
}

# Home route
@app.get("/")
def home():
    return {
        "message": "Road Accident Detection API is running"
    }


# Health check
@app.get("/health")
def health():
    return {"status": "healthy"}


# Image detection API
@app.post("/detect")
async def detect_vehicle(file: UploadFile = File(...)):

    # Validate image type
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image"
        )

    # Read uploaded image
    contents = await file.read()

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty"
        )

    # Convert bytes to OpenCV image
    image_array = np.frombuffer(contents, np.uint8)
    image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if image is None:
        raise HTTPException(
            status_code=400,
            detail="Unable to read image"
        )

    # Initialize counts
    vehicle_counts = {
        "car": 0,
        "motorcycle": 0,
        "bus": 0,
        "truck": 0
    }

    detections = []

    # Run YOLO
    results = model(image)

    for result in results:
        for box in result.boxes:

            class_id = int(box.cls[0])
            confidence = float(box.conf[0])

            # Include vehicles and persons
            if class_id not in VEHICLE_CLASSES and class_id != 0:
                continue

            label = model.names[class_id]

            # Count vehicles
            if class_id in VEHICLE_CLASSES:
                vehicle_counts[label] += 1

            # Bounding box coordinates
            x1, y1, x2, y2 = map(int, box.xyxy[0])

            detections.append({
                "label": label,
                "confidence": round(confidence, 3),
                "box": {
                    "x1": x1,
                    "y1": y1,
                    "x2": x2,
                    "y2": y2
                }
            })

            # Draw bounding box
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
                (x1, max(y1 - 10, 20)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 255, 0),
                2
            )

    # Calculate total vehicles
    total_vehicles = sum(vehicle_counts.values())

    # Encode annotated image as Base64
    success, encoded_image = cv2.imencode(".jpg", image)

    if not success:
        raise HTTPException(
            status_code=500,
            detail="Could not encode detected image"
        )

    image_base64 = base64.b64encode(
        encoded_image.tobytes()
    ).decode("utf-8")

    # Return detection results
    return {
        "success": True,
        "total_vehicles": total_vehicles,
        "vehicle_counts": vehicle_counts,
        "total_persons": sum(
            1 for item in detections if item["label"] == "person"
        ),
        "detections": detections,
        "annotated_image": image_base64
    }
