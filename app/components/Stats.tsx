import React from "react";

type StatsProps = {
  number: number;
  label: string;
};

const Stats = ({ number, label }: StatsProps) => {
  return (
    <div className="w-full border rounded-md border-foreground p-[8px] text-center h-[120px] md:min-h-[200px] flex justify-center items-center flex-col">
      <p className="text-5xl md:text-7xl font-melodrama font-[600]">{number}</p>
      <p className="text-sm md:text-base">{label}</p>
    </div>
  );
};

export default Stats;
