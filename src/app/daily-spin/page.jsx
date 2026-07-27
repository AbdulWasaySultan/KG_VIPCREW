"use client";
import PrizeWheelModal from "@/components/Modals/PrizeWheelModal";
import PrizeWheel from "@/components/SpinWheel";
import { useState } from "react";

function page() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="px-5 py-5">
        <h1 className="text-2xl font-bold">Daily Spin</h1>
      </div>
      <div className="px-5 flex flex-col items-center">
        <h1 className="font-bold">Current Wheel:</h1>
        <PrizeWheel />
        <h2>Cooldown: 24h</h2>
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 p-2 mb-2 rounded-lg"
        >
          Change Wheel
        </button>
      </div>
      <PrizeWheelModal open={open} onOpenChange={setOpen} />
    </div>
  );
}

export default page;
