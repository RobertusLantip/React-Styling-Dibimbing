import React from 'react';

const BrandsCard = ({ brands }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <h3 className="text-gray-900 text-2xl font-bold mb-3">Brands</h3>
      <div className="flex items-center gap-6">
        {brands.map((brand) => (
          <img 
            key={brand.id}
            src={brand.logo} 
            alt={brand.name}
            className="h-6" 
          />
        ))}
      </div>
    </section>
  );
};

export default BrandsCard;
