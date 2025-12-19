import React from "react";

const Card = ({ clubs }) => {
  const {
    clubName,
    description,
    category,
    bannerImage,
    createdAt,
    managerEmail,
  } = clubs;
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <figure className="h-48 overflow-hidden">
        <img
          src={bannerImage}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </figure>
      <div>
        <h2 className="card-title">{clubName}</h2>
        <div className="badge text-xs badge-xs badge-secondary rounded-full">
          {category}
        </div>
        <div className="text-xs text-secondary">{managerEmail}</div>
        <div className="text-xs text-secondary">{createdAt}</div>
        <p className="line-clamp-1">{description}</p>
        <div className="card-actions justify-between items-center mt-4">
          <div className="flex gap-4 text-sm text-base-content/60"></div>
          <button
            className="btn rounded-full btn-primary
                       hover:from-red-600 hover:to-pink-500 text-white w-full btn-sm"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
