export function FlowSVG() {
  return (
    <svg
      className="flow-svg"
      width="100%"
      height="280"
      viewBox="0 0 1200 280"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <marker
          id="waterArrow"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#0ea5e9" />
        </marker>
        <marker
          id="sludgeArrow"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#a78076" />
        </marker>
      </defs>

      <line x1="50" y1="80" x2="150" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />
      <line x1="250" y1="80" x2="350" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />
      <line x1="450" y1="80" x2="550" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />
      <line x1="650" y1="80" x2="750" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />
      <line x1="850" y1="80" x2="950" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />
      <line x1="1050" y1="80" x2="1150" y2="80" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#waterArrow)" />

      <path
        d="M 850 150 Q 850 200 650 200 Q 650 150 650 120"
        stroke="#a78076"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="6,4"
        markerEnd="url(#sludgeArrow)"
      />
      <line x1="950" y1="150" x2="950" y2="210" stroke="#a78076" strokeWidth="2.5" strokeDasharray="6,4" markerEnd="url(#sludgeArrow)" />
      <line x1="350" y1="130" x2="350" y2="180" stroke="#a78076" strokeWidth="2.5" strokeDasharray="6,4" markerEnd="url(#sludgeArrow)" />
      <line x1="150" y1="130" x2="150" y2="180" stroke="#a78076" strokeWidth="2.5" strokeDasharray="6,4" markerEnd="url(#sludgeArrow)" />

      <text x="100" y="65" fontSize="11" fill="#0ea5e9" fontWeight="bold">Water Flow</text>
      <text x="500" y="65" fontSize="11" fill="#0ea5e9" fontWeight="bold">Water Flow</text>
      <text x="900" y="65" fontSize="11" fill="#0ea5e9" fontWeight="bold">Water Flow</text>
      <text x="200" y="195" fontSize="10" fill="#a78076" fontWeight="bold">Sludge</text>
      <text x="700" y="215" fontSize="10" fill="#a78076" fontWeight="bold">Return Sludge</text>
    </svg>
  );
}
