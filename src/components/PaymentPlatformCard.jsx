import React from 'react';

const PaymentPlatformCard = ({ paymentMethods, platform }) => {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <section className="rounded-2xl bg-white shadow-md p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-3">Payment medium</h4>
        <div className="space-y-3 text-gray-800">
          {paymentMethods.map((method) => (
            <div key={method.id} className="flex items-center gap-3">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${method.bgColor}`}>
                {method.icon}
              </div>
              <span className="text-sm">{method.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white shadow-md p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-3">Platform</h4>
        <div className="flex items-center gap-3 text-gray-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-500">
            <svg className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 4a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2V4zm3 11a1 1 0 000 2h8a1 1 0 000-2H6z" />
            </svg>
          </div>
          <span className="text-sm">{platform}</span>
        </div>
      </section>
    </div>
  );
};

export default PaymentPlatformCard;
