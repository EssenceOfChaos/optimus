const SEGMENTS = 40;

/**
 * Renders the "above target" probability as a segmented terminal-style
 * gauge, e.g. probabilityAbove = 62.5 lights up 25 of 40 ticks in green.
 */
export default function ProbabilityMeter({ probabilityAbove, probabilityBelow }) {
  const litCount = Math.round((probabilityAbove / 100) * SEGMENTS);

  return (
    <div>
      <div className="prob-meter">
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <div
            key={i}
            className={`prob-meter__tick ${i < litCount ? "prob-meter__tick--above" : ""}`}
          />
        ))}
      </div>
      <div className="prob-meter__labels">
        <span className="below mono-num">{probabilityBelow} below</span>
        <span className="above mono-num">{probabilityAbove} above</span>
      </div>
    </div>
  );
}
