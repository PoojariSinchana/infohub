import React, { useState } from "react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";

const App = () => {
  const [activeTab, setActiveTab] = useState("Weather");

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-center">
      <h1 className="text-3xl font-bold mb-6">InfoHub</h1>

      <div className="flex justify-center gap-4 mb-6">
        <button onClick={() => setActiveTab("Weather")} className="px-4 py-2 bg-blue-500 text-white rounded">
          Weather
        </button>
        <button onClick={() => setActiveTab("Currency")} className="px-4 py-2 bg-green-500 text-white rounded">
          Currency
        </button>
        <button onClick={() => setActiveTab("Quote")} className="px-4 py-2 bg-purple-500 text-white rounded">
          Quote
        </button>
      </div>

      {activeTab === "Weather" && <WeatherModule />}
      {activeTab === "Currency" && <CurrencyConverter />}
      {activeTab === "Quote" && <QuoteGenerator />}
    </div>
  );
};

export default App;
