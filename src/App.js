import ModernDetector from "./components/ModernDetector";

export default function App() {
  return (
    <>
      {/* Stars */}
      <div className="star-grid"></div>

        <div className="rings"></div>
      

      {/* Detector UI on top */}
      <div className="detector-container">
        <ModernDetector />
      </div>
    </>
  );
}