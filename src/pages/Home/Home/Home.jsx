import React, { useEffect, useState } from "react";
import Hero from "../../../components/Hero";
import ClubSphere from "../../../components/ClubSphere";
// import { useLoaderData } from "react-router";
import JoinClub from "../../../components/JoinClub";
import Card from "../../../components/Card/Card";

const Home = () => {
  // const data = useLoaderData();
  // console.log(data);
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/latest-simples")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  return (
    <div className="">
      <Hero></Hero>
      <div className="text-2xl text-center font-bold"> Latest Clubs</div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-10">
        {data.map((clubs) => (
          <Card key={clubs._id} clubs={clubs} />
        ))}
      </div>
      <section className="">
        <ClubSphere></ClubSphere>
      </section>
      <section>
        <JoinClub></JoinClub>
      </section>
    </div>
  );
};

export default Home;
