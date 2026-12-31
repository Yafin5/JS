const getRandomInt = require("./base/getRandomInt");
const greetByName = require("./base/greetByName");
const sumBigIntegers = require("./base/sumBigIntegers");

console.log("=== Типи даних ===");

const number = 100;
const text = "Hello JavaScript";
const isActive = true;
const games = ["Minecraft", "Terraria", "Rust"];

const user = {
    name: "Dmytro",
    nickname: "Astral_time"
};

console.log(number, typeof number);
console.log(text, typeof text);
console.log(isActive, typeof isActive);
console.log(games, typeof games);
console.log("Масив:", Array.isArray(games));
console.log(user, typeof user);


// Переприсвоєння та мутація

console.log("\n=== Переприсвоєння та мутація ===");

let score = 100;

console.log("До переприсвоєння:", score);

score = 200;

console.log("Після переприсвоєння:", score);

console.log("До мутації:", user.nickname);

user.nickname = "Player";

console.log("Після мутації:", user.nickname);


// Форматування числа

console.log("\n=== Форматування числа ===");

const price = 199.567;
const formattedPrice = price.toFixed(2);

console.log("Результат:", formattedPrice);
console.log("Тип:", typeof formattedPrice);


// Некоректне числове перетворення

console.log("\n=== NaN ===");

const invalidNumber = Number("Hello");

console.log("Результат:", invalidNumber);
console.log("Перевірка:", Number.isNaN(invalidNumber));

// Number і BigInt не можна додавати напряму,
// оскільки це різні числові типи.
// Вираз 10 + 1n спричинить TypeError.


// Арифметика BigInt

console.log("\n=== BigInt ===");

const bigNumber = 123n;
const result = bigNumber + 1n;

console.log("Результат:", result);
console.log("Тип:", typeof result);
console.log("Перевірка:", result === 124n);


console.log("\n=== Інкремент і декремент ===");

let counter = 5;
console.log("Початкове значення counter =", counter);

let expressionValue = counter++;
console.log("counter++ повернув", expressionValue, "| тепер counter =", counter);

expressionValue = ++counter;
console.log("++counter повернув", expressionValue, "| тепер counter =", counter);

expressionValue = counter--;
console.log("counter-- повернув", expressionValue, "| тепер counter =", counter);

expressionValue = --counter;
console.log("--counter повернув", expressionValue, "| тепер counter =", counter);


console.log("\n=== Складене присвоєння ===");

let value = 20;
console.log("value =", value);

value += 10;
console.log("value += 10 →", value);

value -= 5;
console.log("value -= 5 →", value);

value *= 2;
console.log("value *= 2 →", value);

value /= 5;
console.log("value /= 5 →", value);

value %= 3;
console.log("value %= 3 →", value);


console.log("\n=== Math та обчислення ===");

const pi = Math.PI;
const rounded = Math.round(89.279);
const power = 3 ** 5;
const randomNumber = getRandomInt(0, 10);

console.log("Math.PI =", pi);
console.log("Math.round(89.279) =", rounded);
console.log("3 ** 5 =", power);
console.log("Випадкове число від 0 до 10 включно:", randomNumber);
console.log("Перевірка обчислень:", pi === Math.PI && rounded === 89 && power === 243);

const inRange = Number.isInteger(randomNumber) && randomNumber >= 0 && randomNumber <= 10;
console.log("Ціле число в заданих межах:", inRange);


console.log("\n=== Робота з рядками ===");

const original = "  вивчити JS і написати гру на JS  ";
const trimmed = original.trim();
const index = trimmed.indexOf("JS");
const hasJS = trimmed.includes("JS");
const updated = trimmed.replaceAll("JS", "JavaScript");
const message = `План на сьогодні — ${updated}.`;

// Лапки допомагають побачити пробіли на початку та в кінці рядка.
console.log("Початковий рядок:", JSON.stringify(original));
console.log("Після trim():", JSON.stringify(trimmed));
console.log("Індекс першого JS після trim():", index);
console.log("Рядок містить JS:", hasJS);
console.log(message);


console.log("\n=== Значення за замовчуванням ===");

console.log("0 || 10 =", 0 || 10);
console.log("0 ?? 10 =", 0 ?? 10);


console.log("\n=== Приклади викликів функцій ===");

// За однакових меж можливий лише один результат.
const fixedNumber = getRandomInt(5, 5);
console.log("getRandomInt(5, 5) →", fixedNumber, "| Очікується 5");

const greeting = greetByName("Привіт", "Дмитро");
console.log('greetByName("Привіт", "Дмитро") →', greeting, "| Очікується Привіт, Дмитро!");

const sum = sumBigIntegers("9007199254740993", "7");
console.log('sumBigIntegers("9007199254740993", "7") →', sum, "| Очікується", 9007199254741000n);
