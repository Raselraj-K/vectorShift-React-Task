import { Handle, Position } from "reactflow";

function BaseNode({ title, label, handle = [], children }) {
  const positionSet = {
    right: Position?.Right,
    left: Position?.Left,
    top: Position?.Top,
    bottom: Position?.Bottom,
  };
  return (
    <>
      <div className="node-block-header">
        <span>{title}</span>
      </div>
      <div className="children-block">
        <label>{label}</label>
        <div className="children">{children}</div>
      </div>
      {handle.map((handle, index) => (
        <Handle
          className="handle nodrag"
          key={index}
          type={handle?.type}
          position={positionSet[handle?.position]}
          id={handle?.id}
          style={handle?.style}
          // hidden={handle?.hidden || false}
        />
      ))}
    </>
  );
}

export default BaseNode;
