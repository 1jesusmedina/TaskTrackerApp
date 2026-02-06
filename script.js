// script.js
// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array called tasks
// TODO: Call the render function to update the table with the new tasks.

// Section 2: App State Variables
let tasks = []
const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

console.log("Initial taskForm:", taskForm);
console.log("Initial taskTable:", taskTable);
console.log("Initial tasks array:", tasks);

// Function to handle form submission
function handleSubmission(event) {
    event.preventDefault();
    // Get form input values
    const taskName = document.getElementById('taskName').value.trim();
    const taskDescription = document.getElementById('taskDescription').value.trim();
    const taskDeadline = document.getElementById('taskDeadline').value;
    
    // Validate input fields
    if (!taskName || !taskDeadline) {
        alert('Task name and deadline are required!');
        return; // Exit early if validation fails
    }
    
    // Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
    
    // Clear the form
    taskForm.reset();
    
    // Call the render function
    render();
}

// Function to render tasks in the table
function render() {
    // Use array methods to create a new table row of data for each item in the array
    if (tasks.length === 0) {
        taskTable.innerHTML = '<tbody><tr><td colspan="5">No tasks yet. Add a task to get started!</td></tr></tbody>';
        return;
    }
    
    taskTable.innerHTML = '<tbody>' + tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td><button onclick="markTaskComplete(this)">Complete</button></td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
    `).join('') + '</tbody>';
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// Call the init function to set up the initial state of the app
init();