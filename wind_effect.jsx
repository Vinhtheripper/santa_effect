
import Lottie from "lottie-react";
import santaAnimation from "../assets/Christmas_wind.json"; 

const ChristmaswindEffect = () => {
  

  return (
    <div style={{ 
      position: "fixed", 
      top: -50,          // Đẩy lên sát mép trên (chỉnh số âm nếu muốn giấu bớt phần trên)
      right: -50,       // Lệch sang phải (số âm để đẩy sát hoặc ra ngoài mép một chút)
      width: "600px",    // Giảm chiều rộng lại (1500px là quá to so với góc phải)
      height: "auto",
      zIndex: 2000,      // Đảm bảo nằm trên cùng
      pointerEvents: "none",
      animation: "fadeInOut 1.5s ease-in-out"
    }}>
      <Lottie animationData={santaAnimation} loop={true} />
      
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ChristmaswindEffect;