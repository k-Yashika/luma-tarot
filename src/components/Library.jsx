import { useState } from "react";
import { CARDS } from "../utils/constants";
import LibraryModal from "./LibraryModal";

const Library = () => {
  //   const [view, setView] = useState("home");
  const [libFilter, setLibFilter] = useState("all");
  const [modalCard, setModalCard] = useState(null);

  const filteredLib =
    libFilter === "all" ? CARDS : CARDS.filter((c) => c.suit === libFilter);
  return (
    <>
      <div className="library-wrap">
        <p className="section-title" style={{ marginBottom: ".3rem" }}>
          The 78 Cards
        </p>
        <p className="section-sub">Explore meanings, keywords & symbolism</p>
        <div className="library-filters">
          {["all", "major", "cups", "pentacles", "swords", "wands"].map((f) => (
            <button
              key={f}
              className={`filter-btn${libFilter === f ? " active" : ""}`}
              onClick={() => setLibFilter(f)}
            >
              {f === "all"
                ? "All Cards"
                : f === "major"
                  ? "Major Arcana"
                  : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="library-grid">
          {filteredLib.map((card) => (
            <div
              key={card.id}
              className="lib-card"
              onClick={() => setModalCard(card)}
            >
              <div className="lib-card-emoji">{card.emoji}</div>
              <div className="lib-card-name">{card.name}</div>
              <div className="lib-card-suit">
                {card.suit === "major"
                  ? "Major Arcana"
                  : card.suit.charAt(0).toUpperCase() + card.suit.slice(1)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <LibraryModal modalCard={modalCard} setModalCard={setModalCard} />
    </>
  );
};

export default Library;
