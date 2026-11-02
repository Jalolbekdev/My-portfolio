import { useState, useEffect } from "react";

const MouseFollower = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isFinePointer] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: fine)").matches : true
  );

  useEffect(() => {
    if (!isFinePointer) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <div
      className="mouse__follower"
      style={{
        transform: `translate(${position.x - 20}px, ${position.y - 20}px)`,
        transition: "transform 0.15s ease-out",
        willChange: "transform",
      }}
    />
  );
};

export default MouseFollower;
