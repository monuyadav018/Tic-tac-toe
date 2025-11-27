import React from "react";

const Square = (props) => {
  return (
    <div onClick={props.onClick} className="Container">
      <h1 style={{ color: "white" }}>{props.value}</h1>
    </div>
  );
};

export default Square;
