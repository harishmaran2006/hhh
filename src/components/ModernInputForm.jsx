import { useState } from 'react';
import './ModernDetector.css'; // make sure CSS is included

export default function InputForm({ appliance, setAppliance, power, setPower, hours, setHours }) {
  const appliances = {
    Fan: 0.075,
    TV: 0.1,
    Laptop: 0.05,
    AC: 1.5,
    Light: 0.02,
  };

  return (
    <div className="input-form">
      {/* Appliance Select */}
      <div className="select-container">
        <label className="floating-label">Select Appliance</label>
        <select
          value={appliance}
          onChange={(e) => {
            const selected = e.target.value;
            setAppliance(selected);
            setPower(appliances[selected] || 0);
          }}
        >
          {Object.keys(appliances).map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Power Input */}
      <div className="input-container">
        <label className="floating-label">Power (kW)</label>
        <input
          type="number"
          value={power}
          onChange={(e) => setPower(Number(e.target.value))}
        />
      </div>

      {/* Hours Input */}
      <div className="input-container">
        <label className="floating-label">Usage Time (hours)</label>
        <input
          type="number"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        />
      </div>
    </div>
  );
}