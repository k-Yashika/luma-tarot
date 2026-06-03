const Reading = () => {
  return (
    <>
      {view === "reading" && spread && (
        <div>
          <div className="reading-header">
            <h2>{spread.name}</h2>
            <p>{spread.desc}</p>
          </div>

          <div className="question-area">
            <label className="question-label" htmlFor="q-input">
              Hold your question in mind
            </label>
            <textarea
              id="q-input"
              className="question-input"
              rows={2}
              placeholder="What question are you bringing to the cards today?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>

          <div className="deck-area">
            <p className="deck-prompt">{drawPrompt}</p>

            {/* DECK */}
            <div
              className={`deck-wrap${allDrawn ? " done" : ""}`}
              onClick={drawCard}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`deck-card${shuffling ? " shuffling" : ""}`}
                >
                  <div className="back-inner">✦</div>
                </div>
              ))}
            </div>

            {/* PROGRESS DOTS */}
            <div className="progress-dots">
              {spread.positions.map((_, i) => (
                <div
                  key={i}
                  className={`dot${i < drawnCards.length ? " drawn" : i === drawnCards.length && !allDrawn ? " next" : ""}`}
                />
              ))}
            </div>

            <div className="action-row">
              <button className="btn-outline" onClick={doShuffle}>
                ✦ Shuffle
              </button>
              <button className="btn-outline" onClick={() => setView("home")}>
                New Reading
              </button>
            </div>
          </div>

          {/* CARD SLOTS */}
          {spreadKey === "celtic" ? (
            <div className="celtic-wrap">
              {spread.positions.map((pos, i) => (
                <CelticSlot
                  key={i}
                  position={pos}
                  drawnCard={drawnCards[i] || null}
                  onClickCard={() => setSelectedIdx(i)}
                  isAnimating={animatingIndex === i}
                  areaClass={CELTIC_AREAS[i]}
                />
              ))}
            </div>
          ) : (
            <div className="spread-slots">
              {spread.positions.map((pos, i) => (
                <CardSlot
                  key={i}
                  position={pos}
                  drawnCard={drawnCards[i] || null}
                  onClickCard={() => setSelectedIdx(i)}
                  isAnimating={animatingIndex === i}
                />
              ))}
            </div>
          )}

          {/* CARD DETAIL */}
          {selectedDetail && (
            <div
              className="card-detail"
              style={{ padding: 0, margin: "0 auto 2.5rem" }}
            >
              <div className="detail-header">
                <div className="detail-emoji">{selectedDetail.card.emoji}</div>
                <div>
                  <h3>
                    {selectedDetail.card.name}
                    {selectedDetail.reversed ? " (Reversed)" : ""}
                  </h3>
                  <div className="detail-meta">
                    {selectedDetail.card.suit === "major"
                      ? `Major Arcana · ${selectedDetail.card.num}`
                      : selectedDetail.card.suit.charAt(0).toUpperCase() +
                        selectedDetail.card.suit.slice(1)}{" "}
                    · Position: {spread.positions[selectedIdx]}
                  </div>
                </div>
              </div>
              <div className="detail-body">
                <div className="keywords">
                  {selectedDetail.card.keywords.map((kw) => (
                    <span key={kw} className="keyword">
                      {kw}
                    </span>
                  ))}
                </div>
                <div className="meaning-label">Upright</div>
                <div className="meaning-text">
                  {selectedDetail.card.upright}
                </div>
                <hr className="divider" />
                <div className="meaning-label">Reversed</div>
                <div className="meaning-text reversed">
                  {selectedDetail.card.reversed}
                </div>
                <hr className="divider" />
                <div className="meaning-label">In this position</div>
                <div className="meaning-text">
                  {POSITION_MEANINGS[spread.positions[selectedIdx]] ||
                    `Consider how this card speaks to ${spread.positions[selectedIdx].toLowerCase()}.`}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Reading;
