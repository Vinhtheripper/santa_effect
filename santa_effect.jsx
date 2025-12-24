import React, { useState, useEffect } from "react";
import Lottie from "lottie-react";
import santaAnimation from "../assets/chistmas.json"; 

const ChristmasEffect = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let timer;
    if (show) {
      // Sau khi xuất hiện 10 giây thì ẩn đi 
      timer = setTimeout(() => {
        setShow(false);
      }, 10000); 
    } else {
      // Sau khi ẩn được 60 giây thì hiện lại
      timer = setTimeout(() => {
        setShow(true);
      }, 60000); 
    }

    return () => clearTimeout(timer);
  }, [show]);

  // Nếu show là false thì không vẽ gì ra màn hình cả
  if (!show) return null;

  return (
    <div style={{ 
      position: "fixed", 
      bottom: 20, 
      right: 50, 
      width: 1500, 
      height: 850,
      zIndex: 1000, 
      pointerEvents: "none",
      // Thêm hiệu ứng mờ dần khi ẩn/hiện cho mượt
      animation: "fadeInOut 1s ease-in-out"
    }}>
      <Lottie animationData={santaAnimation} loop={true} />
      
      {/* Thêm một chút CSS inline để làm hiệu ứng mượt mà */}
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ChristmasEffect;