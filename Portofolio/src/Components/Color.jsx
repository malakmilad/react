import { Button } from "@mui/material";
import { useEffect, useState } from "react";

const Color = () => {
  const div = {
    textAlign: "center",
  };

  const red = {
    backgroundColor: "red",
  };

  const blue = {
    backgroundColor: "blue",
  };

  const [color, setColor] = useState(red.backgroundColor);

  const handleColor = (selectedColor) => {
    setColor(selectedColor); 
  };

  // Run useEffect only when 'color' changes
  useEffect(() => {
    localStorage.setItem("color", color);
  }, [color]); // Add color to dependency array to avoid infinite loop

  return (
    <div style={div}> 
      <Button
        variant="contained"
        style={red}
        onClick={() => handleColor(red.backgroundColor)}
      >
        Red
      </Button>
      <Button
        variant="contained"
        style={blue}
        onClick={() => handleColor(blue.backgroundColor)}
      >
        Blue
      </Button>
      <p>Selected Color: {color}</p> 
    </div>
  );
};

export default Color;
