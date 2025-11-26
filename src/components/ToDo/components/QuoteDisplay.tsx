import React, { useEffect, useState } from 'react';

interface Quote {
  text: string;
  author: string;
}

const QuoteDisplay: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch('https://zenquotes.io/api/random');
        const data = await response.json();
        // The API returns an array with one random quote.
        const randomQuote = data[0];
        setQuote({ text: randomQuote.q, author: randomQuote.a });
      } catch (error) {
        console.error('Error fetching quote:', error);
        setQuote({
          text: "The only way to do great work is to love what you do.",
          author: "Steve Jobs"
        });
      }
    };

    fetchQuote();
  }, []);

  if (!quote) {
    return <div className="text-white/70 animate-pulse">Loading inspiration...</div>;
  }

  return (
    <div className="mb-8 p-6 text-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg max-w-2xl mx-auto">
      <p className="text-xl md:text-2xl font-light italic text-white mb-2">
        "{quote.text}"
      </p>
      <p className="text-sm text-white/80 font-medium">
        — {quote.author ? quote.author.split(',')[0] : 'Unknown'}
      </p>
    </div>
  );
};

export default QuoteDisplay;