import React from "react";
function App() {
  return (
    <div
      style={{
        backgroundColor: "#FFFACD", 
        textAlign: "center",
        minHeight: "100vh", 
        padding: "20px",
        fontFamily: "Arial"
      }}
    >
    </div>
      <h1 style={{ color: "red" }}>Product Showcase</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            backgroundColor: "#ADD8E6", 
            color: "black",
            padding: "15px",
            width: "200px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
          }}
        >
          <h2>Wireless Mouse</h2>
          <p>Price: ₹799</p>
          <p>Category: Electronics</p>
        </div>
        <div
          style={{
            backgroundColor: "#90EE90", 
            color: "black",
            padding: "15px",
            width: "200px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
          }}
        >
          <h2>Running Shoes</h2>
          <p>Price: ₹2499</p>
          <p>Category: Footwear</p>
        </div>
        <div
          style={{
            backgroundColor: "#FF7F7F", 
            color: "black",
            padding: "15px",
            width: "200px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
          }}
        >
          <h2>Smart Watch</h2>
          <p>Price: ₹3999</p>
          <p>Category: Gadgets</p>
        </div>
      </div>
    </div>
  );
}

export default App;


