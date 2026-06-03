import { useState } from "react";

let idCounter = 0;

export default function useCards() {
  const [cards, setCards] = useState([]);

  const deal = () => {
  const suits = ["♠", "♥", "♦", "♣"];
const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const randomSuit = suits[Math.floor(Math.random() * suits.length)];
const randomRank = ranks[Math.floor(Math.random() * ranks.length)];

const newCard = {
  id: idCounter++,
  flipped: false,
  removing: false,
  selected: true,

  suit: randomSuit,
  rank: randomRank
};

  setCards(prev =>
    prev.map(card => ({ ...card, selected: false }))
  );

  setCards(prev => [...prev, newCard]);
};

  const flipFront = () => {
  const targetId = getTargetCardId();
  if (targetId === null) return;

  setCards(prev =>
    prev.map(card =>
      card.id === targetId
        ? { ...card, flipped: true }
        : card
    )
  );
};

const flipBack = () => {
  const targetId = getTargetCardId();
  if (targetId === null) return;

  setCards(prev =>
    prev.map(card =>
      card.id === targetId
        ? { ...card, flipped: false }
        : card
    )
  );
};

  const remove = () => {
  const targetId = getTargetCardId();
  if (targetId === null) return;

  setCards(prev =>
    prev.map(card =>
      card.id === targetId
        ? { ...card, removing: true, selected: false }
        : card
    )
  );

  setTimeout(() => {
    setCards(prev =>
      prev.filter(card => card.id !== targetId)
    );
  }, 600); 
};

  const selectCard = (id) => {
    setCards((prev) =>
        prev.map((card) => ({
        ...card,
        selected: card.id === id
        }))
    );
  };

  const getTargetCardId = () => {
    const selected = cards.find(c => c.selected);

    if (selected) return selected.id;

    if (cards.length > 0) {
        return cards[cards.length - 1].id; 
    }

    return null;
    };

  return { cards, deal, flipFront, flipBack, remove, selectCard,getTargetCardId };
}