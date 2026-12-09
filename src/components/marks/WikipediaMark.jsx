export const WikipediaMark = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 208"
    className="project-mark"
    role="img"
  >
    <title>Wikipedia Traverse mark</title>
    <desc>
      A globe with a red arc arrow traversing from one side to the other
    </desc>

    <defs>
      <marker
        id="arr-red"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
      >
        <path
          d="M2 1L8 5L2 9"
          fill="none"
          stroke="#e53e3e"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
      <clipPath id="globe-clip">
        <circle cx="100" cy="104" r="72" />
      </clipPath>
    </defs>

    <circle
      cx="100"
      cy="104"
      r="72"
      fill="#1a2744"
      stroke="#3a5296"
      strokeWidth="1.5"
    />

    <g
      clipPath="url(#globe-clip)"
      fill="none"
      stroke="#3a5296"
      strokeWidth="0.8"
      opacity="0.7"
    >
      <line x1="28" y1="104" x2="172" y2="104" />
      <ellipse cx="100" cy="104" rx="72" ry="22" />
      <ellipse cx="100" cy="104" rx="72" ry="46" />
      <ellipse cx="100" cy="78" rx="55" ry="16" />
      <ellipse cx="100" cy="130" rx="55" ry="16" />
    </g>

    <g
      clipPath="url(#globe-clip)"
      fill="none"
      stroke="#3a5296"
      strokeWidth="0.8"
      opacity="0.7"
    >
      <line x1="100" y1="32" x2="100" y2="176" />
      <ellipse cx="100" cy="104" rx="28" ry="72" />
      <ellipse cx="100" cy="104" rx="52" ry="72" />
    </g>

    <circle
      cx="100"
      cy="104"
      r="72"
      fill="none"
      stroke="#4a6bc4"
      strokeWidth="1.5"
    />

    <circle cx="52" cy="88" r="5" fill="#68d391" />

    <path
      d="M 54 86 C 68 44, 138 44, 148 86"
      fill="none"
      stroke="#e53e3e"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="5,3"
      markerEnd="url(#arr-red)"
    />

    <circle cx="148" cy="88" r="5" fill="#e53e3e" />
  </svg>
);
