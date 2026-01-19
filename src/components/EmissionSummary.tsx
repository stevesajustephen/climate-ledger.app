import React from "react";

type EmissionSummaryProps = {
  firstIndex: { label: string; value: number };
  secondIndex: { label: string; value: number };
  thirdIndex: { label: string; value: number };
};

const EmissionSummary = ({
  firstIndex,
  secondIndex,
  thirdIndex,
}: EmissionSummaryProps) => {
  return (
    <div className="emission-summary">
      <div className="item">
        <div> {firstIndex.label}</div>
        <div>{firstIndex.value}</div>
      </div>

      <div className="item">
        <div> {secondIndex.label}</div>
        <div>{secondIndex.value}</div>
      </div>

      <div className="item">
        <div> {thirdIndex.label}</div>
        <div>{thirdIndex.value}</div>
      </div>
    </div>
  );
};

export default EmissionSummary;
