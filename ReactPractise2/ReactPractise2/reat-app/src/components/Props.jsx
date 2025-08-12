import React from "react";

const Props = (props) => {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>City:{props.city}</p>
      <p>State:{props.state}</p>
    </div>
  );
};

export default Props;
