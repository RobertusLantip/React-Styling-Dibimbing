import React from 'react';
import ProfileCard from './components/ProfileCard';
import QuoteCard from './components/QuoteCard';
import PersonalityCard from './components/PersonalityCard';
import BioCard from './components/BioCard';
import CoreNeedsCard from './components/CoreNeedsCard';
import FrustrationsCard from './components/FrustrationsCard';
import BrandsCard from './components/BrandsCard';
import PaymentPlatformCard from './components/PaymentPlatformCard';

export default function App() {
  const profile = {
    name: "Wade Warren",
    occupation: "Coffee shop owner",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    age: 30,
    education: "Masters in Business",
    status: "Married",
    location: "Capetown",
    techLiterate: "High"
  };

  const quote = "I am used to with online service and I usually do my online shopping from Instagram.";

  const personality = ["Introvert", "Thinker", "Spender", "Tech-savy"];

  const bio = "Hi currently lives in Capetown. He is a coffee shop owner. He is currently married and like to go out with friends on long holidays.";

  const coreNeeds = [
    {
      id: 1,
      name: "Need to find people with similar skills that can help tackle company goals.",
    },
    {
      id: 2,
      name: "View all her hirings in an overview.",
    },
    {
      id: 3,
      name: "The price of the service is very important.",
    }
  ];

  const frustrations = [
    "Price is high related to quality they provide",
    "Currently finds perect people from past work relations, family, friends and within my circle and online which is tedious",
    "Not much choice and comparison not available",
  ];

  const brands = [
    {
      id: 1,
      name: "Facebook",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
    },
    {
      id: 2,
      name: "YouTube",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png"
    },
    {
      id: 3,
      name: "Instagram",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
    }
  ];

  const paymentMethods = [
    {
      id: 1,
      name: "Cash/Cheque",
      bgColor: "bg-green-500",
      icon: <span className="text-white text-sm font-bold">$</span>
    },
    {
      id: 2,
      name: "Digital Payment",
      bgColor: "bg-blue-500",
      icon: (
        <svg className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v1H2V6zm0 3h16v5a2 2 0 01-2 2H4a2 2 0 01-2-2V9zm3 3h5a1 1 0 010 2H5a1 1 0 010-2z" />
        </svg>
      )
    }
  ];

  const platform = "Website";

  return (
    <div className="min-h-screen bg-[#14183E] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          
          {/* LEFT COLUMN */}
          <div className="space-y-8 lg:col-span-1">
            <ProfileCard profile={profile} />
            <QuoteCard quote={quote} />
            <PersonalityCard personality={personality} />
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-8 lg:col-span-3">
            <BioCard bio={bio} />
            <CoreNeedsCard coreNeeds={coreNeeds} />
            <FrustrationsCard frustrations={frustrations} />
            <BrandsCard brands={brands} />
            <PaymentPlatformCard 
              paymentMethods={paymentMethods} 
              platform={platform} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
