// GitHub Copilot Practice File

/**
 * Adds two numbers and returns the result.
 * @param {number} a - The first number.
 * @param {number} b - The second number.
 * @returns {number} The sum of a and b.
 */
function addNumbers(a, b) {
	if (typeof a !== "number" || typeof b !== "number") {
		throw new TypeError("Both arguments must be numbers");
	}
	return a + b;
}


/**
 * Calculates the factorial of a non-negative integer.
 * @param {number} n - A non-negative integer.
 * @returns {number} The factorial of n.
 */
function factorial(n) {
	if (typeof n !== "number") {
		throw new TypeError("Input must be a number");
	}
	if (!Number.isInteger(n)) {
		throw new TypeError("Input must be an integer");
	}
	if (n < 0) {
		throw new Error("Factorial is not defined for negative numbers");
	}

	let result = 1;
	for (let i = 2; i <= n; i += 1) {
		result *= i;
	}
	return result;
}


/**
 * Returns the sum of all numbers in an array.
 * @param {number[]} numbers - An array of numbers.
 * @returns {number} The sum of the array elements.
 */
function sumArray(numbers) {
	if (!Array.isArray(numbers)) {
		throw new TypeError("Input must be an array");
	}
	if (numbers.some((n) => typeof n !== "number")) {
		throw new TypeError("All array elements must be numbers");
	}
	return numbers.reduce((sum, value) => sum + value, 0);
}


/**
 * Checks whether a number is even or odd.
 * @param {number} number - An integer to check.
 * @returns {string} "even" if the number is even, "odd" otherwise.
 */
function isEvenOrOdd(number) {
	if (typeof number !== "number") {
		throw new TypeError("Input must be a number");
	}
	if (!Number.isInteger(number)) {
		throw new TypeError("Input must be an integer");
	}
	return number % 2 === 0 ? "even" : "odd";
}


/**
 * Reverses a string, correctly handling Unicode characters and emoji.
 * @param {string} text - The string to reverse.
 * @returns {string} The reversed string.
 */
function reverseString(text) {
	if (typeof text !== "string") {
		throw new TypeError("Input must be a string");
	}
	return Array.from(text).reverse().join("");
}


/**
 * Finds the largest number in a non-empty array.
 * @param {number[]} numbers - A non-empty array of numbers.
 * @returns {number} The largest number in the array.
 */
function findLargestNumber(numbers) {
	if (!Array.isArray(numbers)) {
		throw new TypeError("Input must be an array");
	}
	if (numbers.length === 0) {
		throw new Error("Array must not be empty");
	}
	if (numbers.some((n) => typeof n !== "number")) {
		throw new TypeError("All array elements must be numbers");
	}
	return Math.max(...numbers);
}


/**
 * Counts the number of vowels in a string.
 * @param {string} text - The string to search.
 * @returns {number} The number of vowels found.
 */
function countVowels(text) {
	if (typeof text !== "string") {
		throw new TypeError("Input must be a string");
	}
	const matches = text.match(/[aeiou]/gi);
	return matches ? matches.length : 0;
}


/**
 * Removes duplicate values from an array, preserving original order.
 * @param {Array} items - The array with possible duplicates.
 * @returns {Array} A new array with duplicates removed.
 */
function removeDuplicates(items) {
	if (!Array.isArray(items)) {
		throw new TypeError("Input must be an array");
	}
	return [...new Set(items)];
}


/**
 * Converts a temperature from Celsius to Fahrenheit.
 * @param {number} celsius - Temperature in Celsius.
 * @returns {number} Temperature in Fahrenheit.
 */
function celsiusToFahrenheit(celsius) {
	if (typeof celsius !== "number") {
		throw new TypeError("Input must be a number");
	}
	return (celsius * 9) / 5 + 32;
}


/**
 * Checks whether a string is a palindrome (ignores case and non-alphanumeric characters).
 * @param {string} text - The string to check.
 * @returns {boolean} True if the string is a palindrome, false otherwise.
 */
function isPalindrome(text) {
	if (typeof text !== "string") {
		throw new TypeError("Input must be a string");
	}
	const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
	return normalized === Array.from(normalized).reverse().join("");
}
