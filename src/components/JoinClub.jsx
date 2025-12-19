import React from "react";

const JoinClub = () => {
  return (
    <div>
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Join a Club
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">
              Meet Like-Minded People
            </h3>

            <p className="text-sm text-gray-600">
              Connect with people who share your interests and passions.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">
              Stay Active & Involved
            </h3>

            <p className="text-sm text-gray-600">
              Participate in events, activities, and discussions regularly.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Build New Skills</h3>

            <p className="text-sm text-gray-600">
              Learn, grow, and gain experience through hands-on participation.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Grow Your Network</h3>

            <p className="text-sm text-gray-600">
              Expand your social and professional connections effortlessly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinClub;
