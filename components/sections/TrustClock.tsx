const CENTER = 100;
const FACE_RADIUS = 86;

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function polar(index: number, radius: number) {
  const angle = (index * 6 - 90) * (Math.PI / 180);
  return {
    x: CENTER + Math.cos(angle) * radius,
    y: CENTER + Math.sin(angle) * radius,
  };
}

const TICKS = Array.from({ length: 60 }, (_, index) => {
  const hour = index % 5 === 0;
  const quarter = index % 15 === 0;
  const outer = FACE_RADIUS - 5;
  const inner = quarter ? outer - 12 : hour ? outer - 10 : outer - 5.5;
  return { index, hour, quarter, inner: polar(index, inner), outer: polar(index, outer) };
});

const CHAPTERS = [
  {
    title: "Your money stays in your name.",
    body: "Accounts are opened against your verified identity. Balances and payments are yours to see, any time, in the app.",
  },
  {
    title: "We never ask for your PIN.",
    body: "Not by phone, SMS, WhatsApp or email. If someone asks for a PIN, password or one-time code, it is not NIMCOS MFB.",
  },
  {
    title: "Identity is checked once, properly.",
    body: "A phone number, your BVN or NIN, and a selfie. Higher limits ask for a valid ID and proof of address. Nothing is decided off a handshake.",
  },
  {
    title: "Customer data stays in Nigeria.",
    body: "Records, backups and keys are kept in-country. We share data only when a payment, a credit check or the law requires it.",
  },
];

const formatStep = (index: number) => String(index + 1).padStart(2, "0");
const LAST = formatStep(CHAPTERS.length - 1);

export function TrustClock() {
  return (
    <section
      className="manifesto-run"
      id="security-manifesto"
      aria-labelledby="security-manifesto-title"
      style={{ height: `${CHAPTERS.length * 100}vh` }}
    >
      <div className="manifesto-sticky">
        <div className="manifesto">
          <div className="manifesto-rail">
            <span>SECURITY</span>
          </div>
          <div className="manifesto-progress" aria-hidden="true">
            <i />
          </div>

          <div className="manifesto-clock" aria-hidden="true">
            <span className="manifesto-clock-halo" />
            <svg viewBox="0 0 200 200">
              <circle className="manifesto-clock-face" cx={CENTER} cy={CENTER} r={FACE_RADIUS} />
              {TICKS.map((tick) => (
                <line
                  key={tick.index}
                  className={
                    tick.quarter
                      ? "manifesto-clock-tick is-quarter"
                      : tick.hour
                        ? "manifesto-clock-tick is-hour"
                        : "manifesto-clock-tick"
                  }
                  x1={tick.inner.x}
                  y1={tick.inner.y}
                  x2={tick.outer.x}
                  y2={tick.outer.y}
                />
              ))}
              {HOURS.map((hour) => {
                const spot = polar(hour * 5, hour === 12 ? 56 : 58);
                const role = hour === 12 ? "is-noon" : hour % 3 === 0 ? "is-quarter" : "";
                return (
                  <text key={hour} className={role} x={spot.x} y={spot.y}>
                    {hour}
                  </text>
                );
              })}
              <text className="manifesto-clock-brand" x={CENTER} y={134}>
                NIMCOS
              </text>
              <g className="manifesto-clock-hour">
                <line x1={CENTER} y1={CENTER + 10} x2={CENTER} y2={58} />
              </g>
              <g className="manifesto-clock-minute">
                <line x1={CENTER} y1={CENTER + 14} x2={CENTER} y2={30} />
              </g>
              <circle className="manifesto-clock-pin" cx={CENTER} cy={CENTER} r="6.5" />
              <circle cx={CENTER} cy={CENTER} r="2.2" fill="#121a16" />
            </svg>
          </div>

          {CHAPTERS.map((chapter, index) => (
            <article className="manifesto-chapter" key={chapter.title}>
              <p className="manifesto-index">
                {formatStep(index)} / {LAST}
              </p>
              <h2 id={index === 0 ? "security-manifesto-title" : undefined}>{chapter.title}</h2>
              <p>{chapter.body}</p>
            </article>
          ))}

          <p className="manifesto-note">
            KEEP SCROLLING <span>↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
