function MeadowBackground({ darkMode }) {
  return (
    <div className="meadow-backdrop" aria-hidden="true">
      {/* Sky decorations: soft clouds in day mode, stars + moon in night mode */}
      {darkMode ? (
        <div className="meadow-sky-night">
          <span className="star s1" />
          <span className="star s2" />
          <span className="star s3" />
          <span className="star s4" />
          <span className="star s5" />
          <span className="star s6" />
          <span className="meadow-moon" />
        </div>
      ) : (
        <div className="meadow-sky-day">
          <div className="cloud cloud-1" />
          <div className="cloud cloud-2" />
          <div className="cloud cloud-3" />
        </div>
      )}

      {/* Layered rolling grass hills + daisies */}
      <svg
        className="meadow-hills"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Distant soft hill */}
        <path
          className="hill-far"
          d="M0,192 C240,128 480,140 720,188 C980,236 1220,136 1440,168 L1440,320 L0,320 Z"
        />
        {/* Mid hill */}
        <path
          className="hill-mid"
          d="M0,228 C280,180 560,255 860,210 C1120,172 1300,210 1440,225 L1440,320 L0,320 Z"
        />
        {/* Foreground lush grass strip where cats walk */}
        <path
          className="hill-near"
          d="M0,264 C320,242 640,282 980,256 C1200,240 1350,256 1440,262 L1440,320 L0,320 Z"
        />

        {/* Little meadow daisies */}
        <g className="meadow-daisies">
          <g transform="translate(110 278)">
            <circle cx="0" cy="-4" r="3" fill="#fff" />
            <circle cx="4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="4" r="3" fill="#fff" />
            <circle cx="-4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="0" r="2.2" fill="#facc15" />
          </g>
          <g transform="translate(340 288)">
            <circle cx="0" cy="-3.5" r="2.6" fill="#fff" />
            <circle cx="3.5" cy="0" r="2.6" fill="#fff" />
            <circle cx="0" cy="3.5" r="2.6" fill="#fff" />
            <circle cx="-3.5" cy="0" r="2.6" fill="#fff" />
            <circle cx="0" cy="0" r="2" fill="#facc15" />
          </g>
          <g transform="translate(680 284)">
            <circle cx="0" cy="-4" r="3" fill="#fff" />
            <circle cx="4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="4" r="3" fill="#fff" />
            <circle cx="-4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="0" r="2.2" fill="#fb7185" />
          </g>
          <g transform="translate(1060 276)">
            <circle cx="0" cy="-3.5" r="2.6" fill="#fff" />
            <circle cx="3.5" cy="0" r="2.6" fill="#fff" />
            <circle cx="0" cy="3.5" r="2.6" fill="#fff" />
            <circle cx="-3.5" cy="0" r="2.6" fill="#fff" />
            <circle cx="0" cy="0" r="2" fill="#facc15" />
          </g>
          <g transform="translate(1310 286)">
            <circle cx="0" cy="-4" r="3" fill="#fff" />
            <circle cx="4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="4" r="3" fill="#fff" />
            <circle cx="-4" cy="0" r="3" fill="#fff" />
            <circle cx="0" cy="0" r="2.2" fill="#facc15" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default MeadowBackground;
