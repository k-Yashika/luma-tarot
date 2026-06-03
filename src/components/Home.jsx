import { SPREADS } from "../utils/constants";

const Home = ({ startReading }) => {
  return (
    <div className="main">
      <div>
        <div className="hero">
          <span className="hero-symbol">✦</span>

          <h1>
            What does the <em>universe</em>
            <br />
            wish to show you?
          </h1>

          <p className="hero-sub">Tarot as a mirror, not an oracle.</p>
        </div>

        <p className="section-title">Choose Your Spread</p>

        <p className="section-sub">
          Each layout reveals different dimensions of a question
        </p>

        <div className="spreads-grid">
          {Object.entries(SPREADS).map(([key, s]) => (
            <div
              key={key}
              className="spread-card"
              onClick={() => startReading(key)}
            >
              <div className="spread-mini-cards">
                {s.positions
                  .slice(0, Math.min(s.positions.length, 5))
                  .map((_, i) => (
                    <div
                      key={i}
                      className="spread-mini-card"
                      style={{ height: `${20 + (i % 3) * 5}px` }}
                    />
                  ))}
              </div>

              <div className="spread-name">{s.name}</div>
              <div className="spread-desc">{s.desc}</div>

              <div className="spread-count">
                {s.positions.length}{" "}
                {s.positions.length === 1 ? "card" : "cards"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
