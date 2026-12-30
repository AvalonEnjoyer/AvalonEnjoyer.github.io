import type { Project } from '../../types/content';
export function ProjectDiagram({ type }: { type: Project['diagram'] }) {
  return (
    <svg
      className={`project-diagram diagram-${type}`}
      viewBox="0 0 500 220"
      aria-hidden="true"
      fill="none"
    >
      {type === 'vision' && (
        <>
          <rect x="44" y="47" width="112" height="112" rx="3" />
          <path
            d="m44 122 31-37 29 25 24-39 28 51M81 47v112M119 47v112M44 84h112M44 122h112"
            opacity=".45"
          />
          <path d="M174 104h45m-7-6 7 6-7 6" />
          <rect x="237" y="66" width="62" height="78" />
          <rect x="249" y="55" width="62" height="78" />
          <path d="M331 104h32m-7-6 7 6-7 6" />
          <rect className="accent-fill" x="385" y="64" width="64" height="8" />
          <rect x="385" y="89" width="43" height="8" />
          <rect x="385" y="114" width="26" height="8" />
          <text x="44" y="191">
            IMAGE
          </text>
          <text x="232" y="191">
            FEATURES
          </text>
          <text x="379" y="191">
            CLASSES
          </text>
        </>
      )}
      {type === 'transformer' && (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={66 + (i % 3) * 24}
              y={55 + Math.floor(i / 3) * 24}
              width="18"
              height="18"
            />
          ))}
          <path d="M152 89h46" />
          <rect x="216" y="47" width="101" height="87" />
          <path d="M216 76h101M216 105h101M337 89h45" />
          <rect className="accent-fill" x="402" y="61" width="32" height="56" />
          <text x="65" y="180">
            PATCHES
          </text>
          <text x="224" y="180">
            ATTENTION
          </text>
          <text x="387" y="180">
            OUTPUT
          </text>
        </>
      )}
      {type === 'cache' && (
        <>
          <text x="51" y="61">
            KEY → VALUE
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={51 + i * 105}
                y="90"
                width="78"
                height="52"
                className={i === 0 ? 'accent-fill' : ''}
              />
              <text x={78 + i * 105} y="121">
                {['D', 'A', 'C', 'B'][i]}
              </text>
              {i < 3 && <path d={`M${134 + i * 105} 111h16m-5-4 5 4-5 4`} />}
            </g>
          ))}
          <text x="51" y="178">
            MOST RECENT
          </text>
          <text x="346" y="178">
            EVICT NEXT
          </text>
        </>
      )}
      {type === 'backend' && (
        <>
          {[
            ['API', 48],
            ['ORM', 205],
            ['DATABASE', 362],
          ].map(([label, x]) => (
            <g key={label}>
              <rect x={Number(x)} y="66" width="94" height="72" />
              <text x={Number(x) + 12} y="107">
                {label}
              </text>
            </g>
          ))}
          <path d="M151 102h44m-6-5 6 5-6 5M308 102h44m-6-5 6 5-6 5" />
          <path strokeDasharray="4 5" d="M34 46h436v112H34z" />
          <text x="178" y="192">
            DOCKER COMPOSE
          </text>
        </>
      )}
      {type === 'spikes' && (
        <>
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <path opacity=".3" d={`M45 ${60 + row * 48}h410`} />
              <path
                d={`M45 ${60 + row * 48}h${45 + row * 30}l7 -29 7 29h46l7 -29 7 29h${65 - row * 15}l7 -29 7 29h90`}
              />
            </g>
          ))}
          <text x="45" y="207">
            SPIKE EVENTS → TIME
          </text>
        </>
      )}
      {type === 'audio' && (
        <>
          {Array.from({ length: 47 }, (_, i) => (
            <path
              key={i}
              d={`M${48 + i * 9} ${106 - (Math.sin(i * 1.8) * 0.5 + 0.5) * Math.sin((i / 47) * Math.PI) * 65}v${(Math.sin(i * 1.8) * 0.5 + 0.5) * Math.sin((i / 47) * Math.PI) * 130}`}
            />
          ))}
          <text x="48" y="202">
            SIGNAL → REPRESENTATION → CLASS
          </text>
        </>
      )}
    </svg>
  );
}
