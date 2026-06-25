  import React from "react";
  import LatestProduct from "./common/LatestProduct";
  import FeaturedPropduct from "./common/FeaturedPropduct";
  import Hero from "./common/Hero";
  import Layout from "./common/Layout";


  const Home = () => {
    return (
      <>
       <Layout> 
        <Hero />
        <LatestProduct/>
        <FeaturedPropduct />
       </Layout>
      </>
    );
  };

  export default Home;
