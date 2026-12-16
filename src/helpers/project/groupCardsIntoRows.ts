// feature cards grouped into their on-screen rows, top first
export const groupCardsIntoRows = (cards: HTMLElement[]) => {
  const sortedCards = [...cards].sort(
    (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
  );

  const rows: HTMLElement[][] = [];

  sortedCards.forEach((card) => {
    const top = card.getBoundingClientRect().top;
    const currentRow = rows[rows.length - 1];

    if (
      !currentRow ||
      Math.abs(currentRow[0].getBoundingClientRect().top - top) > 10
    ) {
      rows.push([card]);
    } else {
      currentRow.push(card);
    }
  });

  return rows;
};
