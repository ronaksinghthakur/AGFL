import React from "react";
import cover from "../assets/image123.jpg";
export default function Section() {
  return (
    <div className="rounded-4xl h-[600px] bg-cover" style={{ backgroundImage: `url(${cover})` }}>
      <div className="float-right top-30"></div>
    </div>
  );
}
