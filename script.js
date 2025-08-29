// --- Part 1: JavaScript Basics ---

// Variable declarations
const courseName = "JavaScript Fundamentals"; // `const` for a value that won't change
let studentName = "Jane Doe"; // `let` for a value that might change later

// Conditional statement
const studentLoggedIn = true;

if (studentLoggedIn) {
    console.log(`Welcome back, ${studentName}! Ready to master ${courseName}?`);
} else {
    console.log("Please log in to start the assignment.");
}

// Data types and operators
let itemsCount = 5;
let itemPrice = 12.50;
let totalCost = itemsCount * itemPrice;
console.log(`The total cost of ${itemsCount} items at $${itemPrice} each is $${totalCost.toFixed(2)}.`);


// --- Part 2: JavaScript Functions ---

/**
 * Custom function 1: Calculates the total cost with a discount.
 * @param {number} subtotal - The price before any discounts.
 * @param {number} discountRate - The discount percentage (e.g., 0.1 for 10%).
 * @returns {number} The final price after the discount.
 */
function applyDiscount(subtotal, discountRate) {
    return subtotal - (subtotal * discountRate);
}

/**
 * Custom function 2: Formats a name to be in all uppercase.
 * @param {string} name - The name to format.
 * @returns {string} The name in all uppercase.
 */
function formatName(name) {
    return name.toUpperCase();
}

// DOM interaction for Part 2
const calculateBtn = document.getElementById('calculate-btn');
const functionOutput = document.getElementById('function-output');

calculateBtn.addEventListener('click', () => {
    const orderSubtotal = 150;
    const discount = 0.15; // 15% discount
    const finalPrice = applyDiscount(orderSubtotal, discount);
    
    functionOutput.textContent = `Your discounted total is $${finalPrice.toFixed(2)}.`;
    console.log(`The formatted name is: ${formatName(studentName)}`);
});


// --- Part 3: JavaScript Loops ---

// Loop Example 1: `for` loop to generate a dynamic list
const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
const dynamicList = document.getElementById('dynamic-list');

for (let i = 0; i < colors.length; i++) {
    const listItem = document.createElement('li');
    listItem.textContent = colors[i];
    dynamicList.appendChild(listItem);
}

// Loop Example 2: `forEach` loop to log items from an array
const fruits = ['Apple', 'Banana', 'Orange'];
console.log("--- Items from the fruits array using forEach ---");
fruits.forEach(fruit => {
    console.log(fruit);
});


// --- Part 4: Mastering the DOM ---

// DOM Interaction 1: Change an element's text content
const domTextElement = document.getElementById('dom-text');
const changeTextBtn = document.getElementById('change-text-btn');

changeTextBtn.addEventListener('click', () => {
    domTextElement.textContent = "Congratulations! You've successfully manipulated the DOM!";
});

// DOM Interaction 2: Toggle a class on a list
const toggleListBtn = document.getElementById('toggle-list-btn');

toggleListBtn.addEventListener('click', () => {
    dynamicList.classList.toggle('hidden');
    // Change button text to reflect current state
    if (dynamicList.classList.contains('hidden')) {
        toggleListBtn.textContent = 'Show List Items';
    } else {
        toggleListBtn.textContent = 'Toggle List Items';
    }
});

// DOM Interaction 3: Create and append a new element
const addElementBtn = document.getElementById('add-element-btn');

addElementBtn.addEventListener('click', () => {
    const newParagraph = document.createElement('p');
    newParagraph.textContent = "A new paragraph element was added dynamically!";
    newParagraph.style.fontStyle = 'italic';
    newParagraph.style.color = '#e74c3c';
    
    // Append the new element to the DOM section
    const domSection = document.getElementById('part4-dom');
    domSection.appendChild(newParagraph);
});