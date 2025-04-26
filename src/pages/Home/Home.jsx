import React from "react";
import Bannar from "../../Components/Bannar/Bannar";
import Doctors from "../Doctors/Doctors";
import { useLoaderData } from "react-router";
import Count from "../../Components/Count/Count";

const Home = () => {
  const data = useLoaderData();
  

  return (
    <div>
      
      <Bannar></Bannar>
      <Doctors data={data}></Doctors>
      <Count></Count>
    </div>
  );
};

export default Home;
