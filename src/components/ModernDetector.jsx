import { useState } from 'react';
import InputForm from './ModernInputForm';
import ResultCard from './ModernResultCard';
import './ModernDetector.css';

export default function ModernDetector() {
  const [appliance, setAppliance] = useState('Fan');
  const [power, setPower] = useState(0.075);
  const [hours, setHours] = useState(1);
  const [result, setResult] = useState(null);
  const [energyHistory, setEnergyHistory] = useState([]);

  const handleCalculate = () => {
    const energy = power * hours; // kWh
    const money = energy * 10; // ₹
    const co2 = energy * 0.82; // kg CO2

    const newResult = {
      energy: energy.toFixed(3),
      money: money.toFixed(2),
      co2: co2.toFixed(3),
    };
    setResult(newResult);

    // keep last 10 entries for graph
    setEnergyHistory((prev) => [...prev.slice(-9), energy]);
  };

  return (
    <div className="detector-container">
      <div className="detector-card">
        <h1 className="detector-title">Phantom Energy Detector</h1>

       

        {/* Input form */}
        <InputForm
          appliance={appliance}
          setAppliance={setAppliance}
          power={power}
          setPower={setPower}
          hours={hours}
          setHours={setHours}
        />

        <button className="detector-button" onClick={handleCalculate}>
          Calculate
        </button>

        {/* Results */}
        {result && <ResultCard result={result} />}

      </div>
    </div>
  )
}
     