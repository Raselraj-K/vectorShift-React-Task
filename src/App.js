import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import ReactFlow, { ReactFlowProvider } from "reactflow";
import "reactflow/dist/style.css";

// import FlowCanvas from "./FlowCanvas";

function App() {
  return (
    <div className="container">
      <ReactFlowProvider>
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
