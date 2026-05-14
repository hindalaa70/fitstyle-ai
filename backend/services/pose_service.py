import cv2
import mediapipe as mp
import numpy as np
from typing import Dict, Tuple

class PoseService:
    def __init__(self):
        self.pose = mp.solutions.pose.Pose(
            static_image_mode=True,
            min_detection_confidence=0.5
        )
    
    def analyze_image(self, image_path: str) -> Dict:
        image = cv2.imread(image_path)
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = self.pose.process(image_rgb)
        
        if not results.pose_landmarks:
            return {"error": "No pose detected"}
        
        landmarks = results.pose_landmarks.landmark
        return self._extract_body_type(landmarks)
    
    def _extract_body_type(self, landmarks) -> Dict:
        shoulder_width = self._distance(landmarks[11], landmarks[12])
        hip_width = self._distance(landmarks[23], landmarks[24])
        leg_length = self._distance(landmarks[23], landmarks[25])
        
        ratio = shoulder_width / hip_width if hip_width > 0 else 1
        
        if ratio > 0.6:
            body_type = "athletic"
        elif ratio < 0.4:
            body_type = "slender"
        else:
            body_type = "average"
        
        return {
            "bodyType": body_type,
            "shoulderWidth": shoulder_width,
            "hipWidth": hip_width,
            "legLength": leg_length
        }
    
    def _distance(self, p1, p2) -> float:
        return np.sqrt((p1.x - p2.x)**2 + (p1.y - p2.y)**2)

pose_service = PoseService()