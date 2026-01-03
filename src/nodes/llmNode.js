// llmNode.js

import BaseNode from "./baseNode";

export const LLMNode = ({ id, data }) => {
  const handleSource = [
    {
      type: "target",
      position: "left",
      id: `${id}-system`,
      style: { top: `${100 / 3}%` },
    },
    {
      type: "target",
      position: "bottom",
      id: `${id}-prompt`,
      style: { top: `${280 / 3}%` },
    },
  ];
  return (
    <div className="node-block">
      <BaseNode title="LLM" label="" handle={handleSource}>
        <div>
          <span>This is a LLM.</span>
        </div>
      </BaseNode>
    </div>
  );
};
