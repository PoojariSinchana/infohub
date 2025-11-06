import React, { useState } from "react";
import axios from "axios";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(100);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const convert = () => {
    axios.get(`/api/currency?amount=${amount}`)
      .then(res => setData(res.data))
      .catch(() => setError("Failed to convert currency."));
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Currency Converter</h2>
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        className="border px-2 py-1"
      />
      <button onClick={convert} className="ml-2 bg-green-500 text-white px-3 py-1 rounded">Convert</button>

      {error && <p>{error}</p>}
      {data && (
        <div className="mt-3">
          <p>USD: {data.usd}</p>
          <p>EUR: {data.eur}</p>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
