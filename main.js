const getRandomInt = require('./base/getRandomInt');
const greetByName = require('./base/greetByName');
const sumBigIntegers = require('./base/sumBigIntegers');

console.log('Домашнє завдання 14');

/*
 * Завдання 1. Показати префіксний і постфіксний ++ та --.
 * Вивести результат виразу і значення змінної після кожного кроку.
 */

console.log('\n1. Інкремент і декремент');
let i = 5;
console.log('Початкове значення i =', i);

let result = i++;
console.log('i++ →', result, '| тепер i =', i);

result = ++i;
console.log('++i →', result, '| тепер i =', i);

result = i--;
console.log('i-- →', result, '| тепер i =', i);

result = --i;
console.log('--i →', result, '| тепер i =', i);

/*
 * Завдання 2. Почати з myTest = 20 і послідовно показати +=, -=, *=, /=, %=.
 * Після кожної дії вивести нове значення. Для віднімання використати ASCII -=.
 */

console.log('\n2. Складене присвоєння');
let myTest = 20;
console.log('myTest =', myTest);

myTest += 10;
console.log('myTest += 10 →', myTest);

myTest -= 5;
console.log('myTest -= 5 →', myTest);

myTest *= 2;
console.log('myTest *= 2 →', myTest);

myTest /= 5;
console.log('myTest /= 5 →', myTest);

myTest %= 3;
console.log('myTest %= 3 →', myTest);

/*
 * Завдання 3. Зберегти Math.PI, округлити 89.279, обчислити 3 ** 5,
 * створити випадкове навчальне ціле число 0..10 включно.
 */

console.log('\n3. Math та обчислення');
const myPi = Math.PI;
const myRound = Math.round(89.279);
const myPow = 3 ** 5;
const myRandom = getRandomInt(0, 10);

console.log('Math.PI =', myPi);
console.log('Math.round(89.279) =', myRound);
console.log('3 ** 5 =', myPow);
console.log('Випадкове число від 0 до 10 включно:', myRandom);
console.log('Перевірка обчислень:', myPi === Math.PI && myRound === 89 && myPow === 243);

const inRange = Number.isInteger(myRandom) && myRandom >= 0 && myRandom <= 10;
console.log('Ціле число в заданих межах:', inRange);

/*
 * Завдання 4. Створити рядок товару, прибрати крайові пробіли,
 * знайти підрядок та створити опис шаблонним літералом.
 * Додати приклади trim, includes, slice або replaceAll.
 */

console.log('\n4. Робота з рядками');
const productName = '  Ігрова_миша_Attack_Shark_X11  ';
const normalizedName = productName.trim().replaceAll('_', ' ');
const position = normalizedName.indexOf('миша');
const hasWord = normalizedName.includes('миша');
const description = `Товар: ${normalizedName}`;

console.log('Початковий рядок:', JSON.stringify(productName));
console.log('Індекс слова «миша»:', position);
console.log('Є слово «миша»:', hasWord);
console.log(description);

/*
 * Завдання 5. Порівняти результати 0 || 10 і 0 ?? 10.
 */

console.log('\n5. Значення за замовчуванням');
const logicalDefault = 0 || 10;
const nullishDefault = 0 ?? 10;

console.log('0 || 10 =', logicalDefault);
console.log('0 ?? 10 =', nullishDefault);

console.log('\n6. Приклади викликів функцій');

for (let attempt = 1; attempt <= 3; attempt++) {
  console.log('getRandomInt(1, 10) →', getRandomInt(1, 10));
  console.log('getRandomInt(40, 50) →', getRandomInt(40, 50));
  console.log('getRandomInt(1, 100) →', getRandomInt(1, 100));
}

// Коли межі однакові, результат завжди відомий.
console.log('getRandomInt(5, 5) →', getRandomInt(5, 5), '| Очікується 5');

const greeting = greetByName('Hi', 'John');
console.log("greetByName('Hi', 'John') →", greeting, '| Очікується Hi, John');

const sum = sumBigIntegers('9007199254740991', '9007199254740991');
console.log('Сума двох чисел 9007199254740991 →', sum, '| Очікується', 18014398509481982n);
