const LibraryModal = ({ modalCard, setModalCard }) => {
  if (!modalCard) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target.classList.contains("modal-overlay")) {
          setModalCard(null);
        }
      }}
    >
      <div className="modal">
        <div className="modal-header">
          <div>
            <span style={{ fontSize: "1.4rem", marginRight: ".6rem" }}>
              {modalCard.emoji}
            </span>
            <span className="modal-title">{modalCard.name}</span>
          </div>

          <button className="modal-close" onClick={() => setModalCard(null)}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p
            style={{
              fontSize: ".75rem",
              letterSpacing: ".06em",
              color: "var(--gold-dim)",
              marginBottom: ".9rem",
            }}
          >
            {modalCard.suit === "major"
              ? `Major Arcana · ${modalCard.num}`
              : modalCard.suit.charAt(0).toUpperCase() +
                modalCard.suit.slice(1)}
          </p>

          <div className="keywords">
            {modalCard.keywords.map((kw) => (
              <span key={kw} className="keyword">
                {kw}
              </span>
            ))}
          </div>

          <div className="meaning-label" style={{ marginTop: "1rem" }}>
            Upright
          </div>
          <div className="meaning-text">{modalCard.upright}</div>

          <hr className="divider" />

          <div className="meaning-label">Reversed</div>
          <div className="meaning-text reversed">{modalCard.reversed}</div>

          <hr className="divider" />

          <div className="meaning-label">Symbolism</div>
          <div className="meaning-text">
            {modalCard.symbolism ||
              "Symbolism rooted in Rider-Waite tradition."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryModal;
