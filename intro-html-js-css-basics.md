# Introduction to HTML, CSS, and JavaScript Basics

## Table of Contents
1. [What is a Web Application?](#what-is-a-web-application)
2. [HTML Fundamentals](#html-fundamentals)
3. [CSS Fundamentals](#css-fundamentals)
4. [JavaScript Fundamentals](#javascript-fundamentals)
5. [Working Together: Building Interactive Apps](#working-together-building-interactive-apps)
6. [Local Storage & Data Persistence](#local-storage--data-persistence)
7. [File Handling](#file-handling)
8. [Common Patterns in Web Apps](#common-patterns-in-web-apps)

---

## What is a Web Application?

A **web application** is a program that runs in your web browser. Unlike traditional applications that need to be installed on your computer, web apps work through HTML, CSS, and JavaScript files that your browser can read and execute.

### The Three Core Technologies

Think of building a web app like building a house:
- **HTML** is the structure (walls, floors, rooms)
- **CSS** is the styling (paint, furniture, decorations)
- **JavaScript** is the functionality (electricity, plumbing, working doors)

All three work together to create interactive, functional web applications.

---

## HTML Fundamentals

### What is HTML?

HTML (HyperText Markup Language) is the **skeleton** of your web page. It defines what elements exist on the page: buttons, text, images, forms, etc.

### Basic HTML Structure

Every HTML file follows this basic structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Web App</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Your content goes here -->
    <h1>Hello, World!</h1>

    <script src="script.js"></script>
</body>
</html>
```

**Breaking it down:**
- `<!DOCTYPE html>` - Tells the browser this is an HTML5 document
- `<html>` - Root element that contains everything
- `<head>` - Contains metadata (information about the page)
  - `<meta charset="UTF-8">` - Specifies character encoding (supports all characters)
  - `<meta name="viewport"...>` - Makes the page responsive on mobile devices
  - `<title>` - Text that appears in the browser tab
  - `<link rel="stylesheet">` - Connects your CSS file
- `<body>` - Contains all visible content
- `<script>` - Connects your JavaScript file (placed at the end so HTML loads first)

### Common HTML Elements

#### Text Elements
```html
<h1>Main Heading</h1>
<h2>Subheading</h2>
<p>This is a paragraph of text.</p>
<span>Inline text</span>
```

#### Container Elements
```html
<div class="container">
    <!-- A generic container for grouping elements -->
    <p>Content inside a div</p>
</div>

<section id="main-section">
    <!-- A semantic container for a section of content -->
</section>
```

#### Interactive Elements
```html
<!-- Buttons -->
<button onclick="doSomething()">Click Me</button>

<!-- Input Fields -->
<input type="text" placeholder="Enter your name">
<input type="number" min="0" max="100">
<input type="file" accept=".json">

<!-- Dropdown -->
<select id="category">
    <option value="option1">Option 1</option>
    <option value="option2">Option 2</option>
</select>

<!-- Form -->
<form id="myForm">
    <input type="text" name="username" required>
    <button type="submit">Submit</button>
</form>
```

#### Lists
```html
<!-- Ordered list (numbered) -->
<ol>
    <li>First item</li>
    <li>Second item</li>
</ol>

<!-- Unordered list (bullets) -->
<ul>
    <li>Item one</li>
    <li>Item two</li>
</ul>
```

#### Tables
```html
<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Age</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Alice</td>
            <td>30</td>
        </tr>
        <tr>
            <td>Bob</td>
            <td>25</td>
        </tr>
    </tbody>
</table>
```

### HTML Attributes

Attributes provide additional information about elements:

```html
<!-- id: unique identifier for an element -->
<div id="main-container"></div>

<!-- class: can be shared by multiple elements (used for CSS styling) -->
<button class="btn btn-primary">Submit</button>

<!-- data-*: custom attributes for storing data -->
<div data-user-id="12345" data-role="admin"></div>

<!-- Common attributes -->
<img src="image.jpg" alt="Description">
<a href="https://example.com" target="_blank">Link</a>
<input type="text" placeholder="Enter text" required>
```

**Key Concept:** `id` must be unique (only one element can have a specific id), but `class` can be shared by many elements.

---

## CSS Fundamentals

### What is CSS?

CSS (Cascading Style Sheets) controls the **visual appearance** of your HTML elements: colors, fonts, layouts, spacing, and animations.

### Ways to Add CSS

#### 1. Inline CSS (not recommended for large projects)
```html
<p style="color: blue; font-size: 16px;">Styled text</p>
```

#### 2. Internal CSS (in the `<head>` section)
```html
<head>
    <style>
        p {
            color: blue;
            font-size: 16px;
        }
    </style>
</head>
```

#### 3. External CSS (recommended)
```html
<head>
    <link rel="stylesheet" href="styles.css">
</head>
```

### CSS Selectors

Selectors target which HTML elements to style:

```css
/* Element selector - targets all <p> elements */
p {
    color: black;
}

/* Class selector - targets elements with class="button" */
.button {
    background-color: blue;
    color: white;
}

/* ID selector - targets element with id="header" */
#header {
    font-size: 24px;
}

/* Multiple classes */
.btn.btn-primary {
    background-color: green;
}

/* Descendant selector - targets <p> inside <div> */
div p {
    margin: 10px;
}

/* Direct child selector */
div > p {
    font-weight: bold;
}

/* Attribute selector */
input[type="text"] {
    border: 1px solid gray;
}

/* Pseudo-classes */
button:hover {
    background-color: darkblue;
}

.option-btn:active {
    transform: scale(0.98);
}
```

### The Box Model

Every HTML element is a rectangular box with four parts:

```
┌─────────────────────────────────────┐
│           Margin (outside)          │
│  ┌───────────────────────────────┐  │
│  │  Border                       │  │
│  │  ┌─────────────────────────┐  │  │
│  │  │  Padding                │  │  │
│  │  │  ┌───────────────────┐  │  │  │
│  │  │  │    Content        │  │  │  │
│  │  │  │   (text/image)    │  │  │  │
│  │  │  └───────────────────┘  │  │  │
│  │  └─────────────────────────┘  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

```css
.box {
    /* Content dimensions */
    width: 200px;
    height: 100px;

    /* Spacing inside the box */
    padding: 20px;

    /* Border around the box */
    border: 2px solid black;

    /* Spacing outside the box */
    margin: 10px;

    /* Alternative box sizing (recommended) */
    box-sizing: border-box; /* includes padding and border in width/height */
}
```

### Common CSS Properties

#### Colors and Backgrounds
```css
.element {
    color: #333;                    /* text color (hex) */
    background-color: rgb(255, 0, 0); /* background (RGB) */
    background: linear-gradient(to right, blue, purple); /* gradient */
    opacity: 0.8;                   /* transparency (0-1) */
}
```

#### Text Styling
```css
.text {
    font-family: Arial, sans-serif;
    font-size: 16px;
    font-weight: bold;              /* or 300, 400, 700, etc. */
    text-align: center;             /* left, right, center, justify */
    text-transform: uppercase;      /* uppercase, lowercase, capitalize */
    letter-spacing: 1px;
    line-height: 1.5;
}
```

#### Spacing and Sizing
```css
.container {
    width: 100%;
    max-width: 1200px;
    height: 500px;
    min-height: 300px;

    /* Shorthand: top right bottom left */
    margin: 10px 20px 10px 20px;
    /* or: top-bottom left-right */
    padding: 10px 20px;
}
```

#### Display and Layout
```css
.element {
    display: block;         /* Takes full width, stacks vertically */
    display: inline;        /* Takes only needed width, flows horizontally */
    display: inline-block;  /* Combination of both */
    display: none;          /* Hides element completely */
    display: flex;          /* Flexbox layout (explained below) */
    display: grid;          /* Grid layout (explained below) */
}
```

#### Positioning
```css
.element {
    position: static;       /* Default positioning */
    position: relative;     /* Relative to normal position */
    position: absolute;     /* Relative to nearest positioned ancestor */
    position: fixed;        /* Relative to viewport (stays on scroll) */
    position: sticky;       /* Toggles between relative and fixed */

    /* Used with non-static positions */
    top: 10px;
    right: 20px;
    bottom: 10px;
    left: 20px;
    z-index: 100;          /* Stacking order (higher = on top) */
}
```

#### Borders and Shadows
```css
.card {
    border: 1px solid #ddd;
    border-radius: 8px;              /* rounded corners */
    box-shadow: 0 2px 8px rgba(0,0,0,0.1); /* horizontal vertical blur color */
}
```

### Flexbox Layout

Flexbox makes it easy to create flexible, responsive layouts:

```css
.container {
    display: flex;

    /* Direction */
    flex-direction: row;            /* row, column, row-reverse, column-reverse */

    /* Alignment along main axis (horizontal if row) */
    justify-content: center;        /* flex-start, flex-end, center, space-between, space-around */

    /* Alignment along cross axis (vertical if row) */
    align-items: center;            /* flex-start, flex-end, center, stretch */

    /* Wrap items to new line */
    flex-wrap: wrap;                /* nowrap, wrap, wrap-reverse */

    /* Gap between items */
    gap: 20px;
}

.item {
    /* Grow to fill space */
    flex-grow: 1;

    /* Shrink if needed */
    flex-shrink: 1;

    /* Base size */
    flex-basis: 200px;

    /* Shorthand: grow shrink basis */
    flex: 1 1 200px;
}
```

**Example:**
```html
<div class="flex-container">
    <div class="flex-item">Item 1</div>
    <div class="flex-item">Item 2</div>
    <div class="flex-item">Item 3</div>
</div>
```

```css
.flex-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
}

.flex-item {
    flex: 1;
    padding: 10px;
    background: lightblue;
}
```

### Grid Layout

Grid is perfect for two-dimensional layouts:

```css
.grid-container {
    display: grid;

    /* Define columns */
    grid-template-columns: 200px 1fr 200px;  /* fixed, flexible, fixed */
    /* or */
    grid-template-columns: repeat(3, 1fr);   /* 3 equal columns */
    /* or */
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); /* responsive */

    /* Define rows */
    grid-template-rows: 100px auto 100px;

    /* Gaps */
    gap: 20px;                      /* row and column gap */
    row-gap: 20px;
    column-gap: 30px;
}

.grid-item {
    /* Span multiple columns/rows */
    grid-column: 1 / 3;             /* span from column 1 to 3 */
    grid-row: 1 / 2;
}
```

### CSS Variables (Custom Properties)

Store reusable values:

```css
:root {
    --primary-color: #4CAF50;
    --secondary-color: #f1f1f1;
    --text-color: #333;
    --spacing: 20px;
}

.button {
    background-color: var(--primary-color);
    color: white;
    padding: var(--spacing);
}

/* Override variables in dark mode */
.dark-mode {
    --primary-color: #45a049;
    --text-color: #f1f1f1;
}
```

### Responsive Design

Make your app work on different screen sizes:

```css
/* Mobile-first approach */
.container {
    width: 100%;
    padding: 10px;
}

/* Tablet and up */
@media (min-width: 768px) {
    .container {
        width: 750px;
        padding: 20px;
    }
}

/* Desktop and up */
@media (min-width: 1024px) {
    .container {
        width: 1000px;
        padding: 40px;
    }
}

/* Small phones */
@media (max-width: 480px) {
    .container {
        font-size: 14px;
    }
}
```

### Transitions and Animations

Add smooth visual effects:

```css
.button {
    background-color: blue;
    transition: background-color 0.3s ease;
}

.button:hover {
    background-color: darkblue;
}

.card {
    transition: all 0.3s ease;
}

.card:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}
```

---

## JavaScript Fundamentals

### What is JavaScript?

JavaScript is a **programming language** that makes your web pages interactive. It can:
- Respond to user actions (clicks, typing, etc.)
- Modify HTML and CSS dynamically
- Store and retrieve data
- Make calculations and decisions
- Communicate with servers

### Adding JavaScript to HTML

#### Inline (not recommended)
```html
<button onclick="alert('Hello!')">Click Me</button>
```

#### Internal (in `<script>` tags)
```html
<script>
    console.log('Hello, World!');
</script>
```

#### External (recommended)
```html
<script src="script.js"></script>
```

### Variables

Variables store data:

```javascript
// Old way (avoid)
var oldVariable = 'value';

// Modern way (use these)
let changeable = 'I can change';
const constant = 'I cannot change';

changeable = 'New value'; // OK
constant = 'New value';   // ERROR!
```

**When to use:**
- Use `const` by default
- Use `let` when the value needs to change
- Avoid `var` in modern JavaScript

### Data Types

```javascript
// String (text)
const name = 'Alice';
const message = "Hello, World!";
const template = `Hello, ${name}!`; // Template literal

// Number
const age = 30;
const price = 19.99;
const negative = -5;

// Boolean (true/false)
const isActive = true;
const hasAccess = false;

// Array (list of values)
const numbers = [1, 2, 3, 4, 5];
const names = ['Alice', 'Bob', 'Charlie'];
const mixed = [1, 'two', true, null];

// Object (key-value pairs)
const person = {
    name: 'Alice',
    age: 30,
    email: 'alice@example.com',
    isActive: true
};

// Null and Undefined
const nothing = null;
let notDefined; // undefined
```

### Operators

```javascript
// Arithmetic
let sum = 5 + 3;        // 8
let diff = 5 - 3;       // 2
let product = 5 * 3;    // 15
let quotient = 6 / 3;   // 2
let remainder = 5 % 2;  // 1 (modulo)

// Comparison
5 === 5          // true (equal value and type)
5 == '5'         // true (equal value, different type)
5 !== 3          // true (not equal)
5 > 3            // true
5 >= 5           // true

// Logical
true && false    // false (AND)
true || false    // true (OR)
!true            // false (NOT)

// Assignment
let x = 5;
x += 3;          // x = x + 3 (now 8)
x -= 2;          // x = x - 2 (now 6)
x++;             // x = x + 1 (now 7)
x--;             // x = x - 1 (now 6)
```

### Strings

```javascript
const text = 'Hello, World!';

// Properties
text.length              // 13

// Methods
text.toUpperCase()       // 'HELLO, WORLD!'
text.toLowerCase()       // 'hello, world!'
text.includes('World')   // true
text.startsWith('Hello') // true
text.endsWith('!')       // true
text.split(', ')         // ['Hello', 'World!']
text.trim()              // removes whitespace from ends
text.replace('Hello', 'Hi') // 'Hi, World!'

// Template literals (backticks)
const name = 'Alice';
const age = 30;
const message = `${name} is ${age} years old.`;
// "Alice is 30 years old."
```

### Arrays

```javascript
const fruits = ['apple', 'banana', 'orange'];

// Access elements (zero-indexed)
fruits[0]                // 'apple'
fruits[1]                // 'banana'

// Properties
fruits.length            // 3

// Add/remove elements
fruits.push('grape');              // Add to end
fruits.pop();                      // Remove from end
fruits.unshift('strawberry');      // Add to beginning
fruits.shift();                    // Remove from beginning

// Find elements
fruits.includes('banana')          // true
fruits.indexOf('orange')           // 2

// Iterate over arrays
fruits.forEach((fruit, index) => {
    console.log(`${index}: ${fruit}`);
});

// Transform arrays
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
// ['APPLE', 'BANANA', 'ORANGE']

// Filter arrays
const longFruits = fruits.filter(fruit => fruit.length > 5);
// ['banana', 'orange']

// Reduce arrays
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((total, num) => total + num, 0);
// 15

// Find element
const found = fruits.find(fruit => fruit.startsWith('b'));
// 'banana'

// Check if all/some elements match
const allShort = fruits.every(fruit => fruit.length < 10);  // true
const someShort = fruits.some(fruit => fruit.length < 5);   // true
```

### Objects

```javascript
const person = {
    name: 'Alice',
    age: 30,
    email: 'alice@example.com',
    hobbies: ['reading', 'coding'],
    address: {
        city: 'New York',
        country: 'USA'
    }
};

// Access properties
person.name              // 'Alice'
person['age']            // 30
person.address.city      // 'New York'

// Modify properties
person.age = 31;
person.phone = '555-1234';  // Add new property

// Delete properties
delete person.email;

// Check if property exists
'name' in person         // true
person.hasOwnProperty('age') // true

// Get keys, values, entries
Object.keys(person)      // ['name', 'age', 'hobbies', 'address']
Object.values(person)    // ['Alice', 31, [...], {...}]
Object.entries(person)   // [['name', 'Alice'], ['age', 31], ...]

// Copy objects
const copy = { ...person };  // Shallow copy
const merged = { ...person, city: 'Boston' }; // Merge and add
```

### Functions

Functions are reusable blocks of code:

```javascript
// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function call
const message = greet('Alice'); // "Hello, Alice!"

// Function with multiple parameters
function add(a, b) {
    return a + b;
}
add(5, 3); // 8

// Function with default parameters
function greet(name = 'Guest') {
    return `Hello, ${name}!`;
}
greet();        // "Hello, Guest!"
greet('Alice'); // "Hello, Alice!"

// Arrow functions (modern syntax)
const greet = (name) => {
    return `Hello, ${name}!`;
};

// Arrow function shorthand (implicit return)
const greet = name => `Hello, ${name}!`;
const add = (a, b) => a + b;

// Functions are values
const multiply = function(a, b) {
    return a * b;
};

// Immediately Invoked Function Expression (IIFE)
(function() {
    console.log('This runs immediately!');
})();
```

### Conditionals

Make decisions in your code:

```javascript
// if statement
const age = 18;
if (age >= 18) {
    console.log('Adult');
}

// if-else
if (age >= 18) {
    console.log('Adult');
} else {
    console.log('Minor');
}

// if-else if-else
if (age < 13) {
    console.log('Child');
} else if (age < 18) {
    console.log('Teenager');
} else {
    console.log('Adult');
}

// Ternary operator (shorthand)
const status = age >= 18 ? 'Adult' : 'Minor';

// Switch statement
const day = 'Monday';
switch (day) {
    case 'Monday':
        console.log('Start of the week');
        break;
    case 'Friday':
        console.log('End of the week');
        break;
    default:
        console.log('Midweek');
}

// Truthy and falsy values
if (value) {
    // Executes if value is truthy
}

// Falsy values: false, 0, '', null, undefined, NaN
// Everything else is truthy

// Logical operators for conditionals
if (age >= 18 && hasLicense) {
    console.log('Can drive');
}

if (isWeekend || isHoliday) {
    console.log('Day off');
}
```

### Loops

Repeat code multiple times:

```javascript
// for loop
for (let i = 0; i < 5; i++) {
    console.log(i); // 0, 1, 2, 3, 4
}

// Loop through array
const fruits = ['apple', 'banana', 'orange'];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// for...of (modern, cleaner)
for (const fruit of fruits) {
    console.log(fruit);
}

// forEach (array method)
fruits.forEach((fruit, index) => {
    console.log(`${index}: ${fruit}`);
});

// while loop
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// do...while (executes at least once)
let num = 0;
do {
    console.log(num);
    num++;
} while (num < 5);

// break and continue
for (let i = 0; i < 10; i++) {
    if (i === 5) break;      // Exit loop
    if (i % 2 === 0) continue; // Skip to next iteration
    console.log(i); // 1, 3
}
```

---

## Working Together: Building Interactive Apps

### The DOM (Document Object Model)

The DOM is a programming interface that represents your HTML as a tree structure that JavaScript can manipulate.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1 id="title">Hello</h1>
    <p class="content">Paragraph</p>
  </body>
</html>
```

DOM Tree:
```
document
  └─ html
      ├─ head
      │   └─ title
      │       └─ "My Page"
      └─ body
          ├─ h1 (id="title")
          │   └─ "Hello"
          └─ p (class="content")
              └─ "Paragraph"
```

### Selecting Elements

```javascript
// Select by ID (returns single element)
const header = document.getElementById('header');

// Select by class (returns collection)
const buttons = document.getElementsByClassName('btn');

// Select by tag name (returns collection)
const paragraphs = document.getElementsByTagName('p');

// Modern selectors (recommended)
const header = document.querySelector('#header');        // First match
const button = document.querySelector('.btn');           // First match
const allButtons = document.querySelectorAll('.btn');    // All matches

// Complex selectors (like CSS)
const firstButton = document.querySelector('div.container button.primary');
const inputs = document.querySelectorAll('input[type="text"]');
```

### Manipulating Elements

```javascript
const element = document.querySelector('#my-element');

// Change content
element.textContent = 'New text';           // Plain text
element.innerHTML = '<strong>Bold</strong>'; // HTML

// Change attributes
element.setAttribute('data-id', '123');
element.getAttribute('data-id');            // '123'
element.removeAttribute('data-id');

// Shorthand for common attributes
element.id = 'new-id';
element.className = 'new-class';

// Change styles
element.style.color = 'blue';
element.style.backgroundColor = 'yellow';
element.style.fontSize = '20px';

// Add/remove classes (recommended for styling)
element.classList.add('active');
element.classList.remove('hidden');
element.classList.toggle('visible');
element.classList.contains('active');       // true/false

// Create new elements
const newDiv = document.createElement('div');
newDiv.textContent = 'New content';
newDiv.classList.add('card');

// Add to page
document.body.appendChild(newDiv);          // Add to end of body
element.appendChild(newDiv);                // Add to end of element
element.insertBefore(newDiv, firstChild);   // Add before another element

// Remove elements
element.remove();                           // Remove from DOM
parent.removeChild(element);                // Old way

// Replace elements
parent.replaceChild(newElement, oldElement);
```

### Event Handling

Events are user actions or browser occurrences that your code can respond to:

```javascript
// Add event listener (recommended)
const button = document.querySelector('#my-button');
button.addEventListener('click', function() {
    console.log('Button clicked!');
});

// Arrow function version
button.addEventListener('click', () => {
    console.log('Button clicked!');
});

// Event with parameter
button.addEventListener('click', (event) => {
    console.log('Clicked element:', event.target);
    console.log('Click coordinates:', event.clientX, event.clientY);
});

// Common events
element.addEventListener('click', handleClick);       // Mouse click
element.addEventListener('dblclick', handleDblClick); // Double click
element.addEventListener('mouseenter', handleEnter);  // Mouse enters
element.addEventListener('mouseleave', handleLeave);  // Mouse leaves
element.addEventListener('mousemove', handleMove);    // Mouse moves

input.addEventListener('input', handleInput);         // Input changes
input.addEventListener('change', handleChange);       // Input loses focus
input.addEventListener('focus', handleFocus);         // Input gains focus
input.addEventListener('blur', handleBlur);           // Input loses focus

form.addEventListener('submit', handleSubmit);        // Form submission

document.addEventListener('keydown', handleKeyDown);  // Key pressed
document.addEventListener('keyup', handleKeyUp);      // Key released

window.addEventListener('load', handleLoad);          // Page loaded
window.addEventListener('resize', handleResize);      // Window resized
window.addEventListener('scroll', handleScroll);      // Page scrolled
```

### Event Object

The event object contains information about the event:

```javascript
element.addEventListener('click', (event) => {
    // Prevent default behavior (e.g., form submission, link navigation)
    event.preventDefault();

    // Stop event from bubbling up to parent elements
    event.stopPropagation();

    // Get the element that triggered the event
    const clicked = event.target;

    // Get the element that the listener is attached to
    const listener = event.currentTarget;

    // Mouse position
    console.log(event.clientX, event.clientY);

    // Keyboard keys
    console.log(event.key, event.code);
});
```

### Form Handling

```html
<form id="my-form">
    <input type="text" id="username" name="username" required>
    <input type="email" id="email" name="email" required>
    <button type="submit">Submit</button>
</form>
```

```javascript
const form = document.getElementById('my-form');

form.addEventListener('submit', (event) => {
    // Prevent page reload
    event.preventDefault();

    // Get form values
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;

    // Or use FormData
    const formData = new FormData(form);
    const username = formData.get('username');
    const email = formData.get('email');

    // Validate
    if (!username || !email) {
        alert('Please fill all fields');
        return;
    }

    // Process form data
    console.log({ username, email });

    // Clear form
    form.reset();
});
```

### Practical Example: Todo List

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Todo List</title>
    <style>
        .container {
            max-width: 500px;
            margin: 50px auto;
            padding: 20px;
        }

        .todo-form {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }

        .todo-form input {
            flex: 1;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }

        .todo-form button {
            padding: 10px 20px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }

        .todo-item {
            display: flex;
            align-items: center;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            margin-bottom: 10px;
        }

        .todo-item.completed {
            opacity: 0.6;
            text-decoration: line-through;
        }

        .todo-item input[type="checkbox"] {
            margin-right: 10px;
        }

        .todo-item .delete-btn {
            margin-left: auto;
            background: #dc3545;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 4px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>My Todo List</h1>

        <form class="todo-form" id="todo-form">
            <input type="text" id="todo-input" placeholder="Enter a task..." required>
            <button type="submit">Add</button>
        </form>

        <div id="todo-list"></div>
    </div>

    <script>
        // State
        let todos = [];

        // DOM elements
        const form = document.getElementById('todo-form');
        const input = document.getElementById('todo-input');
        const todoList = document.getElementById('todo-list');

        // Add todo
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const text = input.value.trim();
            if (!text) return;

            const todo = {
                id: Date.now(),
                text: text,
                completed: false
            };

            todos.push(todo);
            input.value = '';
            renderTodos();
        });

        // Render todos
        function renderTodos() {
            todoList.innerHTML = '';

            todos.forEach(todo => {
                const div = document.createElement('div');
                div.className = `todo-item ${todo.completed ? 'completed' : ''}`;

                div.innerHTML = `
                    <input type="checkbox" ${todo.completed ? 'checked' : ''}
                           onchange="toggleTodo(${todo.id})">
                    <span>${todo.text}</span>
                    <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
                `;

                todoList.appendChild(div);
            });
        }

        // Toggle todo completion
        function toggleTodo(id) {
            const todo = todos.find(t => t.id === id);
            if (todo) {
                todo.completed = !todo.completed;
                renderTodos();
            }
        }

        // Delete todo
        function deleteTodo(id) {
            todos = todos.filter(t => t.id !== id);
            renderTodos();
        }
    </script>
</body>
</html>
```

---

## Local Storage & Data Persistence

Local Storage allows you to save data in the browser that persists even after closing the page.

### Local Storage Basics

```javascript
// Save data (must be strings)
localStorage.setItem('username', 'Alice');
localStorage.setItem('theme', 'dark');

// Retrieve data
const username = localStorage.getItem('username'); // 'Alice'
const theme = localStorage.getItem('theme');       // 'dark'

// Remove data
localStorage.removeItem('username');

// Clear all data
localStorage.clear();

// Check if key exists
if (localStorage.getItem('username') !== null) {
    console.log('Username exists');
}
```

### Storing Objects and Arrays

Local Storage only stores strings, so you need to convert:

```javascript
// Saving objects/arrays
const user = {
    name: 'Alice',
    age: 30,
    preferences: {
        theme: 'dark',
        language: 'en'
    }
};

// Convert to JSON string
localStorage.setItem('user', JSON.stringify(user));

// Retrieve and convert back
const savedUser = JSON.parse(localStorage.getItem('user'));
console.log(savedUser.name); // 'Alice'

// Saving arrays
const todos = [
    { id: 1, text: 'Learn HTML', completed: true },
    { id: 2, text: 'Learn CSS', completed: false }
];

localStorage.setItem('todos', JSON.stringify(todos));

// Retrieve
const savedTodos = JSON.parse(localStorage.getItem('todos'));
```

### Complete Example: Persistent Todo List

```javascript
// Load todos from localStorage on page load
function loadTodos() {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Initialize
let todos = loadTodos();
renderTodos();

// Add todo
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    todos.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTodos(); // Save to localStorage
    input.value = '';
    renderTodos();
});

// Toggle completion
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos(); // Save to localStorage
        renderTodos();
    }
}

// Delete todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos(); // Save to localStorage
    renderTodos();
}
```

### Session Storage

Similar to Local Storage but data is cleared when the browser tab is closed:

```javascript
// Use the same API
sessionStorage.setItem('key', 'value');
const value = sessionStorage.getItem('key');
sessionStorage.removeItem('key');
sessionStorage.clear();
```

---

## File Handling

### Reading Files

The FileReader API allows you to read files selected by the user:

```html
<input type="file" id="file-input" accept=".txt,.json">
```

```javascript
const fileInput = document.getElementById('file-input');

fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    // When file is loaded
    reader.onload = (e) => {
        const content = e.target.result;
        console.log('File content:', content);

        // If JSON file
        if (file.type === 'application/json') {
            try {
                const data = JSON.parse(content);
                console.log('Parsed JSON:', data);
            } catch (error) {
                console.error('Invalid JSON:', error);
            }
        }
    };

    // Read file as text
    reader.readAsText(file);
});
```

### Drag and Drop File Upload

```html
<div id="drop-area">
    Drag & drop files here or click to select
</div>
```

```javascript
const dropArea = document.getElementById('drop-area');

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
});

// Highlight drop area when dragging over
['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.add('drag-over');
    });
});

['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.remove('drag-over');
    });
});

// Handle dropped files
dropArea.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    handleFiles(files);
});

// Also handle click to select
dropArea.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = (e) => handleFiles(e.target.files);
    input.click();
});

function handleFiles(files) {
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            console.log('File loaded:', file.name);
            console.log('Content:', e.target.result);
        };
        reader.readAsText(file);
    });
}
```

### Downloading Files

Create and download files programmatically:

```javascript
function downloadFile(filename, content, mimeType = 'text/plain') {
    // Create a Blob (binary data)
    const blob = new Blob([content], { type: mimeType });

    // Create a download link
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';

    // Trigger download
    document.body.appendChild(a);
    a.click();

    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Example: Download JSON
const data = { name: 'Alice', age: 30 };
downloadFile('data.json', JSON.stringify(data, null, 2), 'application/json');

// Example: Download CSV
const csv = 'Name,Age\nAlice,30\nBob,25';
downloadFile('data.csv', csv, 'text/csv');
```

### Working with JSON

```javascript
// Parse JSON string to object
const jsonString = '{"name":"Alice","age":30}';
const obj = JSON.parse(jsonString);
console.log(obj.name); // 'Alice'

// Convert object to JSON string
const person = { name: 'Alice', age: 30 };
const json = JSON.stringify(person);
// '{"name":"Alice","age":30}'

// Pretty print JSON (with indentation)
const prettyJson = JSON.stringify(person, null, 2);
/*
{
  "name": "Alice",
  "age": 30
}
*/

// Handle parsing errors
try {
    const data = JSON.parse(invalidJson);
} catch (error) {
    console.error('Invalid JSON:', error.message);
}
```

### Working with CSV

```javascript
// Parse simple CSV
function parseCSV(csv) {
    const lines = csv.split('\n');
    const headers = lines[0].split(',');

    const data = [];
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        if (values.length === headers.length) {
            const row = {};
            headers.forEach((header, index) => {
                row[header.trim()] = values[index].trim();
            });
            data.push(row);
        }
    }

    return data;
}

// Example
const csv = `Name,Age,City
Alice,30,New York
Bob,25,Los Angeles`;

const data = parseCSV(csv);
// [
//   { Name: 'Alice', Age: '30', City: 'New York' },
//   { Name: 'Bob', Age: '25', City: 'Los Angeles' }
// ]

// Generate CSV
function generateCSV(data, headers) {
    let csv = headers.join(',') + '\n';

    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header] || '';
            // Escape quotes and wrap in quotes if contains comma
            return value.includes(',') ? `"${value}"` : value;
        });
        csv += values.join(',') + '\n';
    });

    return csv;
}

// Example
const users = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 }
];
const csv = generateCSV(users, ['name', 'age']);
```

---

## Common Patterns in Web Apps

### 1. Toggle Visibility

```javascript
const modal = document.querySelector('.modal');
const openBtn = document.querySelector('.open-modal');
const closeBtn = document.querySelector('.close-modal');

openBtn.addEventListener('click', () => {
    modal.classList.add('show');
    // or: modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    // or: modal.style.display = 'none';
});
```

```css
.modal {
    display: none;
}

.modal.show {
    display: flex;
}
```

### 2. Tabs

```html
<div class="tabs">
    <button class="tab-btn active" data-tab="tab1">Tab 1</button>
    <button class="tab-btn" data-tab="tab2">Tab 2</button>
</div>

<div class="tab-content active" id="tab1">Content 1</div>
<div class="tab-content" id="tab2">Content 2</div>
```

```javascript
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active from all
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active to clicked
        button.classList.add('active');
        const tabId = button.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    });
});
```

### 3. Filtering/Searching

```javascript
const searchInput = document.querySelector('#search');
const items = document.querySelectorAll('.item');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
```

### 4. Notifications/Toasts

```javascript
function showNotification(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Show with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Hide after duration
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}

// Usage
showNotification('Task completed!', 'success');
showNotification('Error occurred!', 'error');
```

```css
.notification {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 4px;
    color: white;
    opacity: 0;
    transform: translateY(100px);
    transition: all 0.3s ease;
}

.notification.show {
    opacity: 1;
    transform: translateY(0);
}

.notification.success {
    background-color: #4CAF50;
}

.notification.error {
    background-color: #f44336;
}
```

### 5. Loading States

```javascript
function showLoading() {
    document.querySelector('.loading').style.display = 'flex';
}

function hideLoading() {
    document.querySelector('.loading').style.display = 'none';
}

// Usage
async function fetchData() {
    showLoading();

    try {
        // Simulate async operation
        await new Promise(resolve => setTimeout(resolve, 2000));
        // Process data...
    } catch (error) {
        console.error('Error:', error);
    } finally {
        hideLoading();
    }
}
```

### 6. Theme Toggle (Dark Mode)

```javascript
const themeToggle = document.querySelector('.theme-toggle');
let darkMode = localStorage.getItem('darkMode') === 'true';

// Apply saved theme
if (darkMode) {
    document.body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', darkMode);
});
```

```css
:root {
    --bg-color: #fff;
    --text-color: #333;
}

.dark-mode {
    --bg-color: #333;
    --text-color: #f1f1f1;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
}
```

### 7. Form Validation

```javascript
const form = document.querySelector('form');
const email = document.querySelector('#email');
const password = document.querySelector('#password');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll('.error').forEach(el => el.remove());

    let isValid = true;

    // Validate email
    if (!email.value.includes('@')) {
        showError(email, 'Please enter a valid email');
        isValid = false;
    }

    // Validate password
    if (password.value.length < 8) {
        showError(password, 'Password must be at least 8 characters');
        isValid = false;
    }

    if (isValid) {
        // Submit form
        console.log('Form is valid');
    }
});

function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error';
    error.textContent = message;
    input.parentElement.appendChild(error);
    input.classList.add('invalid');
}
```

### 8. Debouncing (Performance)

Useful for search inputs and resize events:

```javascript
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

// Usage: only search after user stops typing for 300ms
const searchInput = document.querySelector('#search');
const debouncedSearch = debounce((value) => {
    console.log('Searching for:', value);
    // Perform search...
}, 300);

searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});
```

### 9. Timer/Countdown

```javascript
class Timer {
    constructor(duration) {
        this.duration = duration; // in seconds
        this.remaining = duration;
        this.intervalId = null;
    }

    start(callback) {
        this.intervalId = setInterval(() => {
            this.remaining--;
            callback(this.remaining);

            if (this.remaining <= 0) {
                this.stop();
            }
        }, 1000);
    }

    stop() {
        clearInterval(this.intervalId);
    }

    reset() {
        this.stop();
        this.remaining = this.duration;
    }
}

// Usage
const timer = new Timer(60); // 60 seconds
const display = document.querySelector('#timer-display');

timer.start((remaining) => {
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    if (remaining === 0) {
        alert('Time is up!');
    }
});
```

### 10. Progress Bars

```javascript
function updateProgress(current, total) {
    const percentage = (current / total) * 100;
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');

    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${Math.round(percentage)}%`;
}

// Usage
updateProgress(7, 10); // 70%
```

```css
.progress-container {
    width: 100%;
    height: 20px;
    background-color: #e0e0e0;
    border-radius: 10px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background-color: #4CAF50;
    transition: width 0.3s ease;
}
```

---

## Best Practices

### 1. Code Organization

```javascript
// Bad: Everything in global scope
let data = [];
function init() { /*...*/ }
function render() { /*...*/ }

// Good: Organize in modules/objects
const App = {
    data: [],

    init() {
        this.loadData();
        this.setupEventListeners();
        this.render();
    },

    loadData() {
        // ...
    },

    setupEventListeners() {
        // ...
    },

    render() {
        // ...
    }
};

App.init();
```

### 2. Naming Conventions

```javascript
// Use descriptive names
const user = { name: 'Alice' };  // Good
const u = { n: 'Alice' };        // Bad

// Use camelCase for variables and functions
const userName = 'Alice';
function getUserName() { }

// Use PascalCase for classes
class UserProfile { }

// Use UPPERCASE for constants
const MAX_USERS = 100;
const API_KEY = 'abc123';

// Booleans should be questions
const isActive = true;
const hasPermission = false;
const canEdit = true;
```

### 3. Avoid Inline Event Handlers

```html
<!-- Bad -->
<button onclick="doSomething()">Click</button>

<!-- Good -->
<button id="my-button">Click</button>
```

```javascript
// Good
document.getElementById('my-button').addEventListener('click', doSomething);
```

### 4. Check for Null/Undefined

```javascript
// Bad
const element = document.querySelector('.missing');
element.classList.add('active'); // Error if element doesn't exist!

// Good
const element = document.querySelector('.missing');
if (element) {
    element.classList.add('active');
}

// Or use optional chaining (modern)
element?.classList.add('active');
```

### 5. Use Comments Wisely

```javascript
// Bad: Obvious comments
let age = 30; // Set age to 30

// Good: Explain why, not what
// Using 30 as default age to match legal requirements
let age = 30;

// Good: Document complex logic
// Calculate streak by iterating backwards from today
// until we find the first day that wasn't completed
function calculateStreak(habit) {
    // ...
}
```

### 6. Avoid Magic Numbers

```javascript
// Bad
setTimeout(() => {
    // ...
}, 86400000); // What is this number?

// Good
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
setTimeout(() => {
    // ...
}, ONE_DAY_MS);
```

---

## Next Steps

Now that you understand HTML, CSS, and JavaScript basics, you're ready to:

1. **Build with AI Assistance**: Use tools like Claude and Cursor to help write code
2. **Work with APIs**: Fetch data from external services
3. **Create Interactive Apps**: Build quiz apps, habit trackers, todo lists, and more
4. **Deploy Your Apps**: Share your creations with others

### Resources for Further Learning

- **MDN Web Docs**: https://developer.mozilla.org/ (Comprehensive web development documentation)
- **JavaScript.info**: https://javascript.info/ (Modern JavaScript tutorial)
- **CSS-Tricks**: https://css-tricks.com/ (CSS tips and techniques)
- **Can I Use**: https://caniuse.com/ (Browser compatibility checker)

### Practice Projects

Try building these to solidify your knowledge:

1. **Personal Homepage**: Create a page about yourself with HTML/CSS
2. **Calculator**: Build a simple calculator with JavaScript
3. **Todo List**: Create a todo app with local storage persistence
4. **Quiz App**: Build an interactive quiz with score tracking
5. **Weather Dashboard**: Fetch and display weather data (using APIs)

---

## Summary

You've learned:

- **HTML**: Structure and elements (headings, buttons, forms, tables)
- **CSS**: Styling, layouts (Flexbox, Grid), responsive design
- **JavaScript**: Variables, functions, arrays, objects, DOM manipulation, events
- **Local Storage**: Saving data in the browser
- **File Handling**: Reading and downloading files
- **Common Patterns**: Tabs, modals, notifications, timers

These fundamentals are the building blocks of all web applications. As you continue learning, you'll discover more advanced concepts, but these basics will always be essential.

**Remember**: The best way to learn is by building. Start small, experiment often, and use AI tools to help you along the way!
