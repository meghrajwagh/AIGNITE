"use client";

import * as faceapi from "face-api.js";
import { useEffect, useRef } from "react";

export default function WebcamEmotion({ onDetect }) {
  const videoRef = useRef();

  useEffect(() => {
    async function setup() {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceExpressionNet.loadFromUri("/models");

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;

      setInterval(async () => {
        const detections = await faceapi
          .detectSingleFace(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          )
          .withFaceExpressions();

        if (detections) {
          onDetect(detections.expressions);
        }
      }, 2000);
    }

    setup();
  }, []);

  return <video ref={videoRef} autoPlay muted width={300} />;
}

