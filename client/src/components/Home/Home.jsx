import React from "react";
import AuthWrapper from "../../Auth/AuthWrapper";
import Products from "./Dashboard/Products";

const Home = () => {
  return (
    <AuthWrapper>
      <div>
        <Products />
      </div>
    </AuthWrapper>
  );
};

export default Home;
