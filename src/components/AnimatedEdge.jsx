import React, { memo } from "react";
import { BaseEdge, getSmoothStepPath } from "reactflow";

const AnimatedEdge = ({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}) => {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isPathActive = data?.isPathActive;
  const activeColor = data?.activeColor || "#3b82f6";

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          strokeWidth: isPathActive ? 3 : 1.5,
          stroke: isPathActive ? activeColor : "#475569", // Active color or Slate-600
          opacity: isPathActive ? 1 : 0.3,
          transition: "all 0.5s ease",
        }}
      />

      {/* Animated Particle if Active */}
      {isPathActive && (
        <circle r="4" fill={activeColor}>
          <animateMotion dur="1.5s" repeatCount="indefinite" path={edgePath} />
        </circle>
      )}

      {/* Subtle flowing particles for idle state */}
      {!isPathActive && (
        <circle r="2" fill="#64748b" opacity="0.5">
          <animateMotion dur="4s" repeatCount="indefinite" path={edgePath} />
        </circle>
      )}
    </>
  );
};

export default memo(AnimatedEdge);
