import { useEffect, useState } from "react";

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    text: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
  },
  {
    text: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
];

export default function Quotes() {
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await fetch("https://zenquotes.io/api/random");

        if (!res.ok) throw new Error("API failed");

        const data = await res.json();

        setQuote({
          text: data[0].q,
          author: data[0].a,
        });
      } catch (err) {
        // if error with zenquotes api then use one of hard-coded quotes.
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        setQuote(randomQuote);
      }
    };

    fetchQuote();
  }, []);

  if (!quote) return <p>Loading...</p>;

  return (
    <div className="QOTD">
      <p>"{quote.text}"</p>
      <p>— {quote.author}</p>
    </div>
  );
}
