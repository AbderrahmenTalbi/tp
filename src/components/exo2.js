import React from "react";

function Exo2() {
  const handleInput = (event) => {
    const outputDiv = document.getElementById("output");
    outputDiv.textContent = event.target.value;
  };
  const handleMouseEnter = (event) => {
    event.target.textContent = "You are hovering over me!";
  };

  const handleMouseLeave = (event) => {
    event.target.textContent = "Hover over me!";
  };

  const handleClick = () => {
    alert("You clicked me");
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleClick}>Click me</button>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Type something..."
          onChange={handleInput}
        />
      </div>

      <div
        id="output"
        style={{ marginTop: "10px", fontWeight: "bold" }}
      ></div>

      <div
        style={{
          marginTop: "30px",
          fontSize: "18px",
          color: "#333",
          cursor: "pointer",
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Hover over me!
      </div>
    </div>
  );
}

export default Exo2;
