/*
 * Реалізувати getRandomInt(min, max) для цілих меж min <= max.
 * Результат – випадкове ціле число, включно з обома межами.
 * Перевірка: кілька викликів для 1..10, 40..50 і 1..100.
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/*
 * Math.random() не повертає 1. Для рівномірного цілого результату
 * використати Math.floor, не Math.round.
 */

module.exports = getRandomInt;
