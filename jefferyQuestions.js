// Authors: Jeffery (question topics), Darren Nathanael (multiple-choice format and extra questions)
export const questions = [
  {
    question: "Which keyword declares a variable that can't be reassigned?",
    choices: ['let', 'var', 'const', 'static'],
    answer: 'const'
  },
  {
    question: 'Which keyword declares a block-scoped variable that can be reassigned?',
    choices: ['const', 'let', 'var', 'function'],
    answer: 'let'
  },
  {
    question: 'What does null mean?',
    choices: ['An error', 'A variable that was never declared', 'The number 0', 'An intentionally empty value'],
    answer: 'An intentionally empty value'
  },
  {
    question: 'Which of these runs as a microtask?',
    choices: ['A setTimeout callback', 'A Promise .then() callback', 'A click event', 'Loading the page'],
    answer: 'A Promise .then() callback'
  },
  {
    question: 'Which keyword is the old, function-scoped way to declare variables?',
    choices: ['var', 'let', 'const', 'new'],
    answer: 'var'
  },
  {
    question: 'What is an array?',
    choices: ['A single text value', 'A true or false value', 'An ordered list of values', 'A type of loop'],
    answer: 'An ordered list of values'
  },
  {
    question: 'What is a function?',
    choices: ['A reusable block of code that runs when called', "A variable that can't change", 'A list of values', 'An HTML element'],
    answer: 'A reusable block of code that runs when called'
  },
  {
    question: 'What is a closure?',
    choices: ['A loop that never ends', 'A function that remembers variables from where it was created', 'A way to close the browser tab', 'A type of array'],
    answer: 'A function that remembers variables from where it was created'
  },
  {
    question: "Inside an object's method, what does this refer to?",
    choices: ['The whole web page', 'The last variable made', "The function's name", 'The object the method belongs to'],
    answer: 'The object the method belongs to'
  },
  {
    question: "What are the three parts inside a for loop's brackets?",
    choices: ['Start, condition, update', 'Name, value, type', 'If, else, return', 'Open, run, close'],
    answer: 'Start, condition, update'
  },
  {
    question: 'When does a while loop stop?',
    choices: ['After 10 runs', 'When its condition becomes false', 'When the page reloads', 'Never'],
    answer: 'When its condition becomes false'
  },
  {
    question: 'When is a while loop usually better than a for loop?',
    choices: ['When looping through an array', 'When counting from 1 to 10', "When you don't know how many times it will repeat", 'Never'],
    answer: "When you don't know how many times it will repeat"
  },
  {
    question: 'What is the value of a variable declared with let but not given a value?',
    choices: ['null', '0', '""', 'undefined'],
    answer: 'undefined'
  },
  {
    question: 'Which of these is a boolean?',
    choices: ['"true"', 'true', '"false"', '1'],
    answer: 'true'
  },
  {
    question: 'What does === check?',
    choices: ['Only the value', 'Value and type', 'Only the type', 'If a variable exists'],
    answer: 'Value and type'
  },
  {
    question: 'What does typeof "hello" return?',
    choices: ['"text"', '"word"', '"string"', '"char"'],
    answer: '"string"'
  },
  {
    question: 'What does push() do to an array?',
    choices: ['Adds an item to the end', 'Removes the last item', 'Sorts it', 'Empties it'],
    answer: 'Adds an item to the end'
  },
  {
    question: 'What does pop() do to an array?',
    choices: ['Adds an item to the start', 'Removes the last item', 'Removes the first item', 'Reverses it'],
    answer: 'Removes the last item'
  },
  {
    question: 'What does map() return?',
    choices: ['The first matching item', 'Nothing', 'A single number', 'A new array with every item changed'],
    answer: 'A new array with every item changed'
  },
  {
    question: 'What does filter() do?',
    choices: ['Keeps only the items that pass a test', 'Sorts the array', 'Changes every item', 'Adds an item'],
    answer: 'Keeps only the items that pass a test'
  },
  {
    question: 'What does reduce() do?',
    choices: ['Removes duplicates', 'Makes the array shorter by 1', 'Combines all items into one value', 'Deletes the array'],
    answer: 'Combines all items into one value'
  },
  {
    question: 'Which quotes are used for template literals?',
    choices: ["'Single quotes'", '"Double quotes"', '`Backticks`', '(Brackets)'],
    answer: '`Backticks`'
  },
  {
    question: 'What does [...myArray] create?',
    choices: ['An error', 'A copy of the array', 'An empty array', 'A string'],
    answer: 'A copy of the array'
  },
  {
    question: 'What does JSON.parse() do?',
    choices: ['Turns an object into JSON text', 'Deletes a JSON file', 'Turns JSON text into an object', 'Sends data to a server'],
    answer: 'Turns JSON text into an object'
  },
  {
    question: 'Which method creates a new HTML element?',
    choices: ['document.makeElement', 'document.newElement', 'document.addElement', 'document.createElement'],
    answer: 'document.createElement'
  },
  {
    question: 'What does addEventListener do?',
    choices: ['Runs a function when an event happens', 'Deletes an element', 'Changes the page title', 'Loads a new page'],
    answer: 'Runs a function when an event happens'
  },
  {
    question: 'On a form submit, what does event.preventDefault() stop?',
    choices: ['The page from reloading', 'The user from typing', 'The button from showing', 'JavaScript from running'],
    answer: 'The page from reloading'
  },
  {
    question: 'What are the three states of a Promise?',
    choices: ['Start, middle, end', 'Pending, fulfilled, rejected', 'True, false, null', 'Open, closed, waiting'],
    answer: 'Pending, fulfilled, rejected'
  },
  {
    question: 'What does fetch() return?',
    choices: ['A string', 'An array', 'A Promise', 'Nothing'],
    answer: 'A Promise'
  },
  {
    question: 'Which keyword makes a class inherit from another class?',
    choices: ['inherits', 'implements', 'super', 'extends'],
    answer: 'extends'
  }
];
