// --- Data and Logic (Core of the Task Manager) ---

// Arrays representing task states
const todo = [];
const inProgress = [];
const done = [];

// Function to simulate adding a task to the 'To Do' list
function addTask(taskText) {
    if (!taskText || taskText.trim() === '') {
        return; // Prevents adding empty tasks
    }

    // Add the task to the todo list
    todo.push(taskText.trim());

    // Logging the result to the console for verification
    console.log(`Task added to To Do: "${taskText.trim()}"`);
    console.log('Current To Do list:', todo);
}

// Function to simulate moving a task from one column (array) to the next
function moveTask(fromArray, toArray, index) {
    if (index >= 0 && index < fromArray.length) {
        // Remove the task from the 'from' array and get its value
        const task = fromArray.splice(index, 1)[0]; // remove and return task
        
        // Add the task to the 'to' array
        toArray.push(task);

        // Logging the result to the console for verification
        console.log(`Task moved: "${task}"`);
        console.log('New state:');
        console.log('To Do:', todo);
        console.log('In Progress:', inProgress);
        console.log('Done:', done);
    } else {
        console.error('Invalid index for move operation.');
    }
}

// --- Example Usage (Simulating button presses and moves) ---

console.log('--- Starting Task Simulation ---');

addTask("Write JavaScript conversion");
addTask("Learn Node.js basics");
addTask("Prepare lunch");

console.log('\n--- First Move: To Do -> In Progress ---');
// Move the first task (index 0) from 'todo' to 'inProgress'
moveTask(todo, inProgress, 0);

console.log('\n--- Second Move: In Progress -> Done ---');
// Move the first task (index 0) from 'inProgress' to 'done'
moveTask(inProgress, done, 0);
