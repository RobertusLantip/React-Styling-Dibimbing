import React from 'react';

const FrustrationsCard = ({ frustrations }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <h3 className="text-gray-900 text-2xl font-bold mb-3">Frustrations</h3>
      <ul className="space-y-3">
        {frustrations.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-gray-700">
            <span className="mt-2 h-2 w-2 rounded-full bg-purple-600" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FrustrationsCard;
