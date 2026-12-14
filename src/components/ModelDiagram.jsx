import { motion, useReducedMotion } from 'framer-motion';

export function ModelDiagram({ highlightedHypothesis = null }) {
  const prefersReducedMotion = useReducedMotion();

  const isHighlighted = (id) => highlightedHypothesis === id;
  const isDimmed = (id) =>
    highlightedHypothesis !== null && highlightedHypothesis !== id;

  const lineOpacity = (id) => (isDimmed(id) ? 0.28 : 1);
  const strokeWidth = (id, base = 2.75) => (isHighlighted(id) ? base + 1.5 : base);

  const renderAnimatedPath = ({
    id,
    d,
    delay = 0,
    labelX,
    labelY,
    labelText,
  }) => {
    const active = isHighlighted(id);
    const strokeColor = active ? '#0293DB' : '#0B2358';
    const sw = strokeWidth(id, 2.75);

    return (
      <g
        key={id}
        style={{ opacity: lineOpacity(id), transition: 'opacity 200ms ease' }}
      >
        {prefersReducedMotion ? (
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={sw}
            markerEnd={`url(#${active ? 'model-arrow-cyan' : 'model-arrow-navy'})`}
          />
        ) : (
          <motion.path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={sw}
            markerEnd={`url(#${active ? 'model-arrow-cyan' : 'model-arrow-navy'})`}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay, ease: 'easeOut' }}
          />
        )}
        {labelText ? (
          <g>
            <rect
              x={labelX - 18}
              y={labelY - 14}
              width="36"
              height="22"
              rx="6"
              fill={active ? '#0293DB' : '#0B2358'}
            />
            <text
              x={labelX}
              y={labelY + 2}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {labelText}
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <svg
      role="img"
      aria-label="Model penelitian pengaruh Negative Electronic Word of Mouth terhadap Revisit Intention melalui Destination Image"
      viewBox="0 0 640 380"
      className="w-full h-auto"
    >
      <defs>
        <marker
          id="model-arrow-navy"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 0 1.2 L 8.8 5 L 0 8.8 z" fill="#0B2358" />
        </marker>
        <marker
          id="model-arrow-cyan"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 0 1.2 L 8.8 5 L 0 8.8 z" fill="#0293DB" />
        </marker>
      </defs>

      {/* H1: X -> Z (solid direct arrow, outer left) */}
      {renderAnimatedPath({
        id: 'H1',
        d: 'M 140 232 L 260 106',
        delay: 0,
        labelX: 176,
        labelY: 156,
        labelText: 'H1',
      })}

      {/* H2: Z -> Y (solid direct arrow, outer right) */}
      {renderAnimatedPath({
        id: 'H2',
        d: 'M 380 106 L 500 232',
        delay: 0.5,
        labelX: 464,
        labelY: 156,
        labelText: 'H2',
      })}

      {/* H3: X -> Y (solid direct arrow, bottom) */}
      {renderAnimatedPath({
        id: 'H3',
        d: 'M 224 285 L 414 285',
        delay: 1.0,
        labelX: 320,
        labelY: 312,
        labelText: 'H3',
      })}

      {/* H4: X -> Z -> Y (dashed indirect arrows, two inner arrows parallel to H1 & H2) */}
      <g
        style={{
          opacity: lineOpacity('H4'),
          transition: 'opacity 200ms ease',
        }}
      >
        {prefersReducedMotion ? (
          <>
            <path
              d="M 176 244 L 292 122"
              fill="none"
              stroke="#0293DB"
              strokeWidth={strokeWidth('H4', 2.75)}
              strokeDasharray="8 6"
              markerEnd="url(#model-arrow-cyan)"
            />
            <path
              d="M 348 122 L 464 244"
              fill="none"
              stroke="#0293DB"
              strokeWidth={strokeWidth('H4', 2.75)}
              strokeDasharray="8 6"
              markerEnd="url(#model-arrow-cyan)"
            />
          </>
        ) : (
          <>
            <motion.path
              d="M 176 244 L 292 122"
              fill="none"
              stroke="#0293DB"
              strokeWidth={strokeWidth('H4', 2.75)}
              strokeDasharray="8 6"
              markerEnd="url(#model-arrow-cyan)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.5, ease: 'easeOut' }}
            />
            <motion.path
              d="M 348 122 L 464 244"
              fill="none"
              stroke="#0293DB"
              strokeWidth={strokeWidth('H4', 2.75)}
              strokeDasharray="8 6"
              markerEnd="url(#model-arrow-cyan)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.75, ease: 'easeOut' }}
            />
          </>
        )}
        <rect
          x="302"
          y="174"
          width="36"
          height="22"
          rx="6"
          fill="#0293DB"
        />
        <text
          x="320"
          y="190"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          H4
        </text>
      </g>

      {/* Top-center ellipse: Destination Image (Z) */}
      <g>
        <ellipse
          cx="320"
          cy="72"
          rx="116"
          ry="46"
          fill="#0E255D"
          stroke="#82B7EA"
          strokeWidth="2"
        />
        <text
          x="320"
          y="67"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="var(--font-sans)"
        >
          Destination Image
        </text>
        <text
          x="320"
          y="89"
          textAnchor="middle"
          fill="#D6E6FB"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          (Z)
        </text>
      </g>

      {/* Bottom-left ellipse: Negative Electronic Word of Mouth (X) */}
      <g>
        <ellipse
          cx="116"
          cy="285"
          rx="108"
          ry="54"
          fill="#264C9A"
          stroke="#82B7EA"
          strokeWidth="2"
        />
        <text
          x="116"
          y="270"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="var(--font-sans)"
        >
          Negative Electronic
        </text>
        <text
          x="116"
          y="290"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="var(--font-sans)"
        >
          Word of Mouth
        </text>
        <text
          x="116"
          y="312"
          textAnchor="middle"
          fill="#D6E6FB"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          (X)
        </text>
      </g>

      {/* Bottom-right ellipse: Revisit Intention (Y) */}
      <g>
        <ellipse
          cx="524"
          cy="285"
          rx="108"
          ry="54"
          fill="#173578"
          stroke="#82B7EA"
          strokeWidth="2"
        />
        <text
          x="524"
          y="278"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="var(--font-sans)"
        >
          Revisit Intention
        </text>
        <text
          x="524"
          y="301"
          textAnchor="middle"
          fill="#D6E6FB"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          (Y)
        </text>
      </g>
    </svg>
  );
}
