import { useEffect } from "react";
import { useReactFlow } from "reactflow";
import { submitPipeline } from "./submitPipeline";

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = () => {
    const nodes = getNodes();
    const edges = getEdges();
    submitPipeline(nodes, edges);
  };

  useEffect(() => {
    getNodes();
    getEdges();
  }, [getNodes, getEdges]);

  return (
    <div className="submit-btn">
      <button
        type="submit"
        onClick={() => {
          handleSubmit();
        }}
      >
        Submit
      </button>
    </div>
  );
};
