import { useEffect, useRef, useState } from "react";
import BaseNode from "./baseNode";

export const OutputNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currName]);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  const handleSource = [
    {
      type: "target",
      position: "left",
      id: `${id}-value`,
    },
    {
      type: "source",
      position: "right",
      id: `${id}-value`,
    },
  ];
  return (
    <div className="node-block">
      <BaseNode title="Output" label="" handle={handleSource}>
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
            value={outputType}
            onChange={handleTypeChange}
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </div>
      </BaseNode>
    </div>
  );
};
