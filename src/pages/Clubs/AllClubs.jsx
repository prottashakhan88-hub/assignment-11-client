import React from "react";
import { useLoaderData } from "react-router";
import Card from "../../components/Card/Card";

const AllClubs = () => {
  const data = useLoaderData();
  return (
    <div>
      <div className="text-2xl text-center font-bold mt-5"> All Clubs</div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-10">
        {data.map((clubs) => (
          <Card key={clubs._id} clubs={clubs} />
        ))}
      </div>
    </div>
  );
};

export default AllClubs;
