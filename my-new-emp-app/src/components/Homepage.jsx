import React, { useState } from "react";

const Homepage = () => {
  // let myname = "";

  let [myname, setMyname] = useState("");

  const handleName = (e) => {
    setMyname(e.target.value);
    console.log(e.target.value);
  };
  return (
    <div>
      Enter Name : <input type="text" onChange={handleName} />
      <h1>Welcome {myname}.. to Homepage</h1>
      <br />
      <br />
    </div>
  );
};

export default Homepage;
