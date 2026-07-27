"use client";
import { useState } from "react";

const data = [
  { option: "Gold", weight: 1, color: "#FFD700" },
  { option: "Silver", weight: 3, color: "#C0C0C0" },
  { option: "Bronze", weight: 6, color: "#CD7F32" },
];

export default function CustomWheel() {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState("");

  const spin = () => {
    if (spinning) return;

    const totalWeight = data.reduce((sum, d) => sum + d.weight, 0);
    const random = Math.random() * totalWeight;
    let cumulative = 0;
    let selectedIndex = 0;

    for (let i = 0; i < data.length; i++) {
      cumulative += data[i].weight;
      if (random <= cumulative) {
        selectedIndex = i;
        break;
      }
    }

    const segmentAngle = 360 / data.length;
    const spinRotation =
      360 * 5 + (360 - (selectedIndex * segmentAngle + segmentAngle / 2) - 90);

    setSpinning(true);
    setRotation(spinRotation);
    setTimeout(() => {
      setSpinning(false);
      setWinner(data[selectedIndex].option);
    }, 4000);
  };

  const segmentAngle = 360 / data.length;

  const describeArc = (x, y, radius, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M",
      x,
      y,
      "L",
      start.x,
      start.y,
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      0,
      end.x,
      end.y,
      "Z",
    ].join(" ");
  };

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  return (
    <div className="flex flex-col items-center space-y-5 mt-5">
      <div className="relative">
        <svg
          width="300"
          height="300"
          viewBox="0 0 300 300"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4s cubic-bezier(0.25, 1, 0.5, 1)"
              : "none",
          }}
        >
          {data.map((item, i) => {
            const startAngle = i * segmentAngle;
            const endAngle = (i + 1) * segmentAngle;
            return (
              <path
                key={i}
                d={describeArc(150, 150, 140, startAngle, endAngle)}
                fill={item.color}
                stroke="#222"
                strokeWidth="2"
              />
            );
          })}

          {/* Labels */}
          {data.map((item, i) => {
            const angle = (i + 0.5) * segmentAngle;
            const rad = (angle * Math.PI) / 180;
            const x = 150 + 80 * Math.cos(rad);
            const y = 150 + 80 * Math.sin(rad);
            return (
              <text
                key={i}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="16"
                fill="#000"
                transform={`rotate(${angle}, ${x}, ${y})`}
              >
                {item.option}
              </text>
            );
          })}
        </svg>

        {/* Pointer */}
        <div
          className="absolute left-1/2 -top-3 -translate-x-1/2 rotate-180"
          style={{
            width: 0,
            height: 0,
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderBottom: "20px solid red",
          }}
        ></div>
      </div>

      {/* <button
        onClick={spin}
        disabled={spinning}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        Spin
      </button>

      {winner && (
        <p className="mt-2 text-lg font-semibold">🎉 Winner: {winner}</p>
      )} */}
    </div>
  );
}
