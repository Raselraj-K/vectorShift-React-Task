import { useEffect, useRef, useState } from "react";
import BaseNode from "./baseNode";
import { useUpdateNodeInternals } from "reactflow";

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();
  const [currText, setCurrText] = useState(data?.text || "");
  // const [inputType, setInputType] = useState(data.inputType || "Text");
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
    setHandleSource(handleList);
  }, [matchVariables?.length]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  const handleTextChange = (e) => {
    const { value } = e?.target;
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...value.matchAll(regex)]?.map((m) => m[1]);
    // const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setMatchVariables(matches);
    setCurrText(e.target.value);
    updateNodeInternals(id);
  };

  return (
    <div className="node-block">
      <BaseNode title="Text" label="Text:" handle={handleSource}>
        <textarea
          className="text-input"
          onChange={handleTextChange}
          value={currText}
          ref={textareaRef}
          rows={1}
        ></textarea>
      </BaseNode>
    </div>
  );
};
