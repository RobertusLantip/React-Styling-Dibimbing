import React from 'react';

const QuoteCard = ({ quote }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <div className="flex items-start gap-4">
        <div className="text-purple-600 text-4xl leading-none">"</div>
        <p className="text-gray-800">{quote}</p>
      </div>
    </section>
  );
};

export default QuoteCard;
