import React from "react";

type EmissionSummaryProps = {
  totalEmission: number;
  totalProduced: number;
  totalAssigned: number;
};

const EmissionSummary = ({
  totalEmission,
  totalProduced,
  totalAssigned,
}: EmissionSummaryProps) => {
  return (
    <div className="emission-summary">
      <div className="item">
        <div> Total Allocated</div>
        <div>{totalAssigned}</div>
      </div>

      <div className="item">
        <div> Total Emission</div>
        <div>{totalEmission}</div>
      </div>

      <div className="item">
        <div> Total Produced</div>
        <div>{totalProduced}</div>
      </div>
    </div>
  );
};

export default EmissionSummary;
