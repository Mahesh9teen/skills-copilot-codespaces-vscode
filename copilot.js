// GitHub Copilot Practice File

// 1. Create a function that adds two numbers and returns the result
function addNumbers(a, b) {
	return a + b;
}


// 2. Write a JavaScript function to calculate factorial of a number
function factorial(n) {
	if (n < 0) {
		throw new Error("Factorial is not defined for negative numbers");
	}

	let result = 1;
	for (let i = 2; i <= n; i += 1) {
		result *= i;
	}
	return result;
}


// 3. Create a function that returns the sum of all numbers in an array
function sumArray(numbers) {
	return numbers.reduce((sum, value) => sum + value, 0);
}


// 4. Write a function that checks if a number is even or odd
function isEvenOrOdd(number) {
	return number % 2 === 0 ? "even" : "odd";
}


// 5. Create a function to reverse a string
function reverseString(text) {
	return text.split("").reverse().join("");
}


// 6. Write a function that finds the largest number in an array
function findLargestNumber(numbers) {
	if (numbers.length === 0) {
		throw new Error("Array must not be empty");
	}
	return Math.max(...numbers);
}


// 7. Create a function that counts the number of vowels in a string
function countVowels(text) {
	const matches = text.match(/[aeiou]/gi);
	return matches ? matches.length : 0;
}


// 8. Write a function to remove duplicate values from an array
function removeDuplicates(items) {
	return [...new Set(items)];
}


// 9. Create a function that converts Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
	return (celsius * 9) / 5 + 32;
}


// 10. Write a function that checks if a string is a palindrome
function isPalindrome(text) {
	const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
	return normalized === normalized.split("").reverse().join("");
}
