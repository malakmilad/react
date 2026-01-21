import { Button } from "@mui/material";
import image from "../../assets/unnamed.jpg";
import "./Profile.css";
import { useState } from "react";

const Profile = () => {
  const [toggle, setToggle] = useState(false);

  const handle = () => {
    setToggle(!toggle);
  };


  return (
    <>
      <img className="avatar" src={image} alt="avatar.jpg" />
      <h1>hello</h1>
      {toggle && (
        <ul>
          <li>html</li>
          <li>css</li>
          <li>js</li>
        </ul>
      )}
      <Button
        className="learn-more"
        variant="contained"
        onClick={handle}
      >
        LEARN MORE
      </Button>
    </>
  );
};

export default Profile;
