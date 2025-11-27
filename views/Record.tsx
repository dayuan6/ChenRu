import React, { useRef, useState, useEffect } from 'react';
import { Video, Loader2 } from 'lucide-react';
import { Page } from '../types';

interface RecordProps {
  onAnalysisComplete: () => void;
}

const Record: React.FC<RecordProps> = ({ onAnalysisComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [timer, setTimer] = useState(15);
  const timerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  // Auto-start camera when component mounts
  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("无法访问摄像头，请检查权限。");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startRecording = () => {
    setIsRecording(true);
    setTimer(15);
    timerRef.current = window.setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          finishRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
    stopCamera();
    setIsAnalyzing(true);

    // Simulate AI Analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      onAnalysisComplete();
    }, 3000);
  };

  const toggleAction = () => {
    if (!cameraActive) {
      startCamera();
    } else if (!isRecording) {
      startRecording();
    } else {
      finishRecording();
    }
  };

  const getButtonText = () => {
    if (!cameraActive) return '开启摄像头';
    if (isRecording) return '完成录制 (点击停止)';
    return '开始录制步态视频';
  };

  return (
    <div className="p-4 flex flex-col h-[85vh]">
      {/* Viewfinder */}
      <div className="flex-grow bg-gray-200 rounded-xl overflow-hidden relative mb-6 shadow-inner flex items-center justify-center">
        {!cameraActive && !isAnalyzing && (
          <div className="text-center text-gray-400">
            <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>点击下方按钮开启摄像头</p>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover bg-black transition-opacity ${
            cameraActive ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-mono animate-pulse flex items-center gap-2 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            REC 00:{timer < 10 ? `0${timer}` : timer}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="space-y-4 mb-16">
        {!isAnalyzing ? (
          <button
            onClick={toggleAction}
            className={`w-full text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
              isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
             {isRecording && <div className="w-3 h-3 bg-white rounded-sm animate-pulse"></div>}
             {getButtonText()}
          </button>
        ) : (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-4">
            <div className="loader w-8 h-8 rounded-full border-4 border-gray-200"></div>
            <div>
              <h4 className="text-blue-800 font-bold text-sm">AI 正在分析中...</h4>
              <p className="text-blue-600 text-xs mt-1">正在上传云端并计算关节角度与步态参数</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Record;