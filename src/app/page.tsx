"use client";
import { useEffect, useState } from "react";

type QuoteResponse = {
  quote: string;
  author: string;
};

async function getQuote(): Promise<QuoteResponse> {
  const response = await fetch("https://dummyjson.com/quotes/random");
  if (!response.ok) {
    throw new Error("Failed to fetch quote");
  }
  const data = await response.json();
  return data;
}

export default function Home() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getApiQuote = async () => {
    setLoading(true);
    setError("");
    try {
      const q = await getQuote();
      const { author: newAuthor, quote: newQuote } = q;
      setAuthor(newAuthor);
      setQuote(newQuote);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getApiQuote();
  }, []);

  return (
    <main className="mt-30 flex justify-center text-white">
      <div
        onClick={getApiQuote}
        className="flex max-w-220 cursor-pointer flex-col gap-3 text-center"
      >
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          error
        ) : (
          <h2 className="text-2xl font-bold">"{quote}"</h2>
        )}

        {!loading && !error && <span className="block self-end">{author}</span>}
      </div>
    </main>
  );
}
