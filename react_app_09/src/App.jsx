import { useState } from "react";

function App() {
  const [color, setColor] = useState("#ffffff");

  const handleChange = (e) => {
    setColor(e.target.value);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center transition-colors duration-500"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Color Picker App</h1>

      <input
        type="color"
        value={color}
        onChange={handleChange}
        className="w-32 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
      />

      <p className="mt-4 text-xl font-mono text-gray-700">
        Selected Color: {color.toUpperCase()}
      </p>
    </div>
  );
}

export default App;
