import { useEffect, useState } from "react";

function Cursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed w-8 h-8 rounded-full border border-purple-500 pointer-events-none z-[999]"
      style={{
        left: position.x - 16,
        top: position.y - 16,
      }}
    />
  );
}

export default Cursor;