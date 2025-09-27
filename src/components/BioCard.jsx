import React from 'react';

const BioCard = ({ bio }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <h3 className="text-gray-900 text-2xl font-bold mb-3">Bio</h3>
      <p className="text-gray-700 leading-relaxed">
        {bio}
      </p>
    </section>
  );
};

export default BioCard;
