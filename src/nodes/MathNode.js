import React from "react";
import BaseNode from "./baseNode";

function MathNode() {
  const handles = [
    {
      type: "target",
      position: "left",
      id: "a",
      style: { top: `${0 / 3}%` },
    },
    {
      type: "target",
      position: "left",
      id: "b",
      style: { top: `${100 / 3}%` },
    },
    {
      type: "source",
      position: "left",
      id: "result",
      style: { top: `${200 / 3}%` },
    },
    {
      type: "source",
      position: "right",
      id: "result",
      style: { top: `${300 / 3}%` },
    },
  ];
  return (
    <div style={{ width: 200, height: 80, border: "1px solid black" }}>
      <BaseNode title="Math" label="Math" handle={handles}>
        <div>A + B</div>
      </BaseNode>
    </div>
  );
}

export default MathNode;
