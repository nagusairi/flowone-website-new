interface FlowoneEyebrowProps {
  badge: string;
  title: string;
  marginBottom?: string;
}

export function FlowoneEyebrow({ badge, title, marginBottom = "1.25rem" }: FlowoneEyebrowProps) {
  return (
    <div className="hero-eyebrow-container" style={{ marginBottom }}>
      <div className="hero-modern-eyebrow is-static" role="note" aria-label={title}>
        <span className="hero-eyebrow-badge">
          <span className="hero-eyebrow-spark" aria-hidden="true">✦</span>
          <span>{badge}</span>
        </span>
        <span className="hero-eyebrow-title">{title}</span>
        <span className="hero-eyebrow-arrow" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
