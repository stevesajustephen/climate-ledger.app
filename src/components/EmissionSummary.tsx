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
      <div className="product-allocated">
        Summary Total Assigned is {totalAssigned}
      </div>
      <div className="product-emissions">
        Summary Total Emission: {totalEmission} KG
      </div>
      <div>Summary Total Produced is {totalProduced}</div>
    </div>
  );
};

export default EmissionSummary;
