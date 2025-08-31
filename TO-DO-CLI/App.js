import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const todo = [];

const showMenu = () => {
  console.log("\n1: Add a Task");
  console.log("2: View Tasks");
  console.log("3: Exit");
  rl.question("Choose an Option: ", handleInput);
};

const handleInput = (option) => {
  if (option === "1") {
    rl.question("Enter the Task: ", (task) => {
      todo.push(task); 
      console.log(`Task added: ${task}`);
      showMenu();
    });
  } 
  else if (option === "2") {
    console.log("\nYour To-Do List:");
    if (todo.length === 0) {
      console.log("No tasks yet!");
    } else {
      todo.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
      });
    }
    showMenu();
  } 
  else if (option === "3") {
    rl.close();
  } 
  else {
    console.log("Wrong option. Please try again.");
    showMenu();
  }
};

showMenu();
