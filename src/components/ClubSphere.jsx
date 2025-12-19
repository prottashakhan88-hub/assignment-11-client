import React from "react";

const ClubSphere = () => {
  // console.log(steps);
  return (
    <div>
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          How ClubSphere Works
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full  text-white font-bold"></div>
            <h3 className="text-lg font-semibold mb-2">
              Create or Join a Club
            </h3>
            <p className="text-sm text-gray-600">
              Sign up and start a new club or join an existing one that matches
              your interests.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full  text-white font-bold"></div>
            <h3 className="text-lg font-semibold mb-2">Organize & Schedule</h3>
            <p className="text-sm text-gray-600">
              Plan events, manage members, and share announcements in one place.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full  text-white font-bold"></div>
            <h3 className="text-lg font-semibold mb-2">Engage & Participate</h3>
            <p className="text-sm text-gray-600">
              RSVP to events, chat with members, and stay connected anytime.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full  text-white font-bold"></div>
            <h3 className="text-lg font-semibold mb-2">Track & Grow</h3>
            <p className="text-sm text-gray-600">
              View insights and feedback to help your club grow and improve.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClubSphere;
