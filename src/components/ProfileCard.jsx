import React from 'react';

const ProfileCard = ({ profile }) => {
  return (
    <section className="rounded-2xl bg-white shadow-md p-6">
      <h1 className="text-3xl font-extrabold text-purple-700">{profile.name}</h1>
      <p className="mt-1 text-gray-700">{profile.occupation}</p>

      <div className="mt-6 flex justify-center">
        <img
          src={profile.image}
          alt="Profile"
          className="h-44 w-44 rounded-full object-cover"
        />
      </div>

      <div className="mt-8 space-y-2 text-gray-800 text-sm">
        <p><span className="font-semibold">AGE:</span> {profile.age}</p>
        <p><span className="font-semibold">EDUCATION:</span> {profile.education}</p>
        <p><span className="font-semibold">STATUS:</span> {profile.status}</p>
        <p><span className="font-semibold">OCCUPATION:</span> {profile.occupation}</p>
        <p><span className="font-semibold">LOCATION:</span> {profile.location}</p>
        <p><span className="font-semibold">TECH LITERATE:</span> {profile.techLiterate}</p>
      </div>
    </section>
  );
};

export default ProfileCard;
