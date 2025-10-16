import React, { useState, useEffect } from "react";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = { name: "Rishith", age: 18, course: "B.Tech" };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        gap: "20px",
        padding: "20px",
        border: "2px solid gray",
        borderRadius: "10px",
        width: "fit-content",
        fontSize: "34px",       // 👈 big font here
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div><strong>Name:</strong> {student.name}</div>
      <div><strong>Age:</strong> {student.age}</div>
      <div><strong>Course:</strong> {student.course}</div>
    </div>
  );
}

export default App;
