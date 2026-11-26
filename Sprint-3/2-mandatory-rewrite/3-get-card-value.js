function getCardValue(card) {
    const rank =card.slice(0, -1);
    if (rank === "A") return 11;
    if (["K", "Q", "J", "10"].includes(rank)) return 10;
    const numericValue = perseInt(rank, 10);
    if (numericValue >= 2 && numericValue <= 9) return numericValue;
    // replace with your code from key-implement
 
throw new Error("Invalid card rank.");
}
module.exports = getCardValue;