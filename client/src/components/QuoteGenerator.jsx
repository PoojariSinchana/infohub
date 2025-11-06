import React, { useEffect, useState } from "react";
import axios from "axios";

const QuoteGenerator = () => {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    try {
      const res = await axios.get("/api/quote");
      console.log("Response from backend:", res.data); // Debug log
      setQuote(res.data.quote);
    } catch (err) {
      console.error("Error fetching quote:", err);
      setQuote("Failed to fetch quote.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="quote-box">
      <h2>Motivational Quote</h2>
      {loading ? <p>Loading...</p> : <p>"{quote}"</p>}
      <button onClick={fetchQuote}>Get New Quote</button>
    </div>
  );
};

export default QuoteGenerator;
