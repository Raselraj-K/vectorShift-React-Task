import { useEffect, useRef, useState } from "react";
import BaseNode from "./baseNode";

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const handleSource = [
    {
      type: "source",
      position: "bottom",
      id: `${id}-output`,
    },
  ];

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
