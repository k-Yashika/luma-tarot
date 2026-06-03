export function CardBack({ empty, onClick }) {
  return (
    <div className={`card-back-face${empty ? " empty" : ""}`} onClick={onClick}>
      {!empty && <div className="back-inner">✦</div>}
    </div>
  );
}

export function CardFront({ card, reversed, onClick }) {
  return (
    <div className="card-face" onClick={onClick}>
      <div className="card-art">{card.emoji}</div>
      <div className="card-footer">
        <div className="card-name-sm">{card.name}</div>
        {reversed && <div className="card-rev-badge">Reversed</div>}
      </div>
    </div>
  );
}

export function CardSlot({ position, drawnCard, onClickCard, isAnimating }) {
  const flipped = !!drawnCard && !isAnimating;
  const innerClass = `card-inner${isAnimating ? " animating" : flipped ? (drawnCard.reversed ? " reversed" : " flipped") : ""}`;

  return (
    <div className="card-slot">
      <div className="slot-label">{position}</div>
      <div className="slot-frame">
        <div className={innerClass}>
          <CardBack
            empty={!drawnCard}
            onClick={drawnCard ? () => onClickCard() : undefined}
          />
          {drawnCard && (
            <CardFront
              card={drawnCard.card}
              reversed={drawnCard.reversed}
              onClick={onClickCard}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function CelticSlot({
  position,
  drawnCard,
  onClickCard,
  isAnimating,
  areaClass,
}) {
  return (
    <div className={`card-slot ${areaClass}`}>
      <div className="slot-label">{position}</div>
      <div className="slot-frame">
        <div
          className={`card-inner${isAnimating ? " animating" : drawnCard ? (drawnCard.reversed ? " reversed" : " flipped") : ""}`}
        >
          <CardBack
            empty={!drawnCard}
            onClick={drawnCard ? onClickCard : undefined}
          />
          {drawnCard && (
            <CardFront
              card={drawnCard.card}
              reversed={drawnCard.reversed}
              onClick={onClickCard}
            />
          )}
        </div>
      </div>
    </div>
  );
}
