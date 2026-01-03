import { useEffect } from "react";
import { useReactFlow } from "reactflow";

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = () => {
    //
    console.log(getNodes());
    console.log(getEdges());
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
