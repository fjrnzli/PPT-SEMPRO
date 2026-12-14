import { motion, useReducedMotion } from 'framer-motion';
import { clean } from '../utils/clean';

export function FlowDiagram({
  nodes = [],
  edges = [],
  viewBox = '0 0 880 320',
  ariaLabel = 'Diagram alur kerangka pemikiran',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  const validNodes = nodes.filter((node) => clean(node?.label));
  if (validNodes.length === 0) {
    return null;
  }

  const nodeMap = new Map(validNodes.map((n) => [n.id, n]));

  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      viewBox={viewBox}
      className={`w-full h-auto ${className}`.trim()}
    >
      <defs>
        <marker
          id="flow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#82B7EA" />
        </marker>
      </defs>

      {/* Edges */}
      {edges.map((edge, idx) => {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        if (!fromNode || !toNode) return null;

        const fw = fromNode.width ?? 180;
        const fh = fromNode.height ?? 74;
        const th = toNode.height ?? 74;

        const x1 = fromNode.x + fw;
        const y1 = fromNode.y + fh / 2;
        const x2 = toNode.x;
        const y2 = toNode.y + th / 2;

        const edgeLabel = clean(edge.label);
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2 - 10;

        const lineProps = {
          x1,
          y1,
          x2: x2 - 4,
          y2,
          stroke: edge.dashed ? '#0293DB' : '#82B7EA',
          strokeWidth: 1.5,
          strokeDasharray: edge.dashed ? '5 4' : undefined,
          markerEnd: 'url(#flow-arrow)',
        };

        return (
          <g key={`${edge.from}-${edge.to}-${idx}`}>
            {prefersReducedMotion ? (
              <line {...lineProps} />
            ) : (
              <motion.line
                {...lineProps}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.28, delay: 0.12 + idx * 0.08 }}
              />
            )}
            {edgeLabel ? (
              <text
                x={midX}
                y={midY}
                textAnchor="middle"
                fill="#B5D2F4"
                fontSize="12"
                fontFamily="var(--font-mono)"
              >
                {edgeLabel}
              </text>
            ) : null}
          </g>
        );
      })}

      {/* Nodes */}
      {validNodes.map((node, idx) => {
        const w = node.width ?? 180;
        const h = node.height ?? 74;
        const label = clean(node.label);
        const sublabel = clean(node.sublabel);
        const borderColor = node.accent
          ? 'rgba(2, 147, 219, 0.72)'
          : 'rgba(130, 183, 234, 0.32)';

        const groupContent = (
          <>
            <rect
              x={node.x}
              y={node.y}
              width={w}
              height={h}
              rx={10}
              fill="rgba(6, 26, 70, 0.78)"
              stroke={borderColor}
              strokeWidth={1.25}
            />
            <text
              x={node.x + w / 2}
              y={node.y + (sublabel ? h / 2 - 6 : h / 2 + 5)}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {label}
            </text>
            {sublabel ? (
              <text
                x={node.x + w / 2}
                y={node.y + h / 2 + 16}
                textAnchor="middle"
                fill="#B5D2F4"
                fontSize="12"
                fontFamily="var(--font-sans)"
              >
                {sublabel}
              </text>
            ) : null}
          </>
        );

        if (prefersReducedMotion) {
          return <g key={node.id}>{groupContent}</g>;
        }

        return (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.28, delay: idx * 0.08 }}
          >
            {groupContent}
          </motion.g>
        );
      })}
    </svg>
  );
}
