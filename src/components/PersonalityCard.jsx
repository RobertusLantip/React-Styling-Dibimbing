import React from 'react';

const PersonalityCard = ({ personality }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <h3 className="text-gray-900 text-2xl font-bold mb-4">Personality</h3>
      <div className="flex flex-wrap gap-3">
        {personality.map((item) => (
          <span key={item} className="rounded-full bg-gray-200 px-4 py-2 text-sm text-gray-700">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

export default PersonalityCard;
