import React from "react";
import Products from "../components/Products";

const Logical = () => {
  const foods = ["apple", "banana"];
  return (
    <div>
      <Products foods={foods} />
    </div>
  );
};

export default Logical;
