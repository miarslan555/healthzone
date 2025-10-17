"use client";
import { useState, useEffect } from "react";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 p-3 rounded-full text-white shadow-lg transition"
        style={{
          backgroundColor: "#9b2c2c",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b83232")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#9b2c2c")}
      >
        ↑
      </button>
    )
  );
}
