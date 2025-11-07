import React from 'react';
import { getBezierPath, useInternalNode, Position, Node, EdgeProps ,InternalNode} from '@xyflow/react';
import { getEdgeParams } from './initialElements';

const FloatingEdge: React.FC<EdgeProps> = ({
  id,
  source,
  target,
  markerEnd,
  style,
}) => {
  const sourceNode = useInternalNode(source) as InternalNode<Node> | null;
  const targetNode = useInternalNode(target) as InternalNode<Node> | null;

  if (!sourceNode || !targetNode) return null;

  const { sx, sy, tx, ty, sourcePos, targetPos } = getEdgeParams(sourceNode, targetNode);

  const [edgePath] = getBezierPath({
    sourceX: sx,
    sourceY: sy,
    sourcePosition: sourcePos,
    targetPosition: targetPos,
    targetX: tx,
    targetY: ty,
  });

  return (
    <path
      id={id}
      className="react-flow__edge-path"
      d={edgePath}
      markerEnd={markerEnd}
      style={style}
    />
  );
};

export default FloatingEdge;
