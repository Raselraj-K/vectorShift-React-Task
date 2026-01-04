import { useEffect, useRef, useState } from "react";
import BaseNode from "./baseNode";
import { useUpdateNodeInternals } from "reactflow";

export const InputNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");
  const [matchVariables, setMatchVariables] = useState([]);
  const [handleSource, setHandleSource] = useState([]);

  useEffect(() => {
    const handleList = [];
    for (let index = 0; index < matchVariables.length; index++) {
      handleList?.push({
        type: "source",
        position: "left",
        id: `customInput-${index}-value`,
        style: { top: 10 + index * 30 },
      });
    }
    console.log(handleList);
    setHandleSource(handleList);
  }, [matchVariables?.length]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currName]);

  const handleNameChange = (e) => {
    const { value } = e?.target;
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...value.matchAll(regex)]?.map((m) => m[1]);
    // const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setMatchVariables(matches);
    setCurrName(e.target.value);
    updateNodeInternals(id);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <div className="node-block">
      <BaseNode title="Input" label="ss" handle={handleSource}>
        <>
          <div className="input-element">
            <label>Name:</label>
            <textarea
              className="text-input"
              onChange={handleNameChange}
              value={currName}
              ref={textareaRef}
              rows={1}
            ></textarea>
          </div>
          <div className="input-element">
            <label>Type:</label>
            <select
              className="select-input"
              value={inputType}
              onChange={handleTypeChange}
            >
              <option value="Text">Text</option>
              <option value="File">File</option>
            </select>
          </div>
        </>
      </BaseNode>
    </div>
  );
};
