export default function ResultCard({ result }) {
  return (
    <div className="result-card">
      <h2>Results:</h2>
      <p>⚡ Energy Used: {result.energy} kWh</p>
      <p>💸 Money Wasted: ₹{result.money}</p>
      <p>🌍 CO₂ Emitted: {result.co2} kg</p>
    </div>
  );
}