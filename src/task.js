const toDo = document.querySelector("#todo-list");
const inProgress = document.querySelector("#in-progress-list");
const doneTask = document.querySelector("#done-list");

//Create and Return a task
function createTask(inputTitle, inputDescription, inputStatus) {
  const task = {
    id: crypto.randomUUID(),
    title: inputTitle,
    description: inputDescription,
    status: inputStatus,
  };
  return task;
}

//automatically store the task
let tasks = [];
tasks.push(createTask("Buy groceries", "Buy milk and eggs", "todo"));
tasks.push(createTask("do homework", "math algebra", "in-progress"));
tasks.push(createTask("create a video", "intro video", "done"));
// console.log(tasks);

//iterate using loop
for (let task of tasks) {
  //create elements for to-do
  const div = document.createElement("div");
  const taskTitle = document.createElement("h3");
  const para = document.createElement("p");
  div.appendChild(taskTitle);
  div.appendChild(para);

  if (task.status === "todo") {
    toDo.appendChild(div);
    taskTitle.textContent = task.title;
    para.textContent = task.description;
  } else if (task.status === "in-progress") {
    inProgress.appendChild(div);
    taskTitle.textContent = task.title;
    para.textContent = task.description;
  } else {
    doneTask.appendChild(div);
    taskTitle.textContent = task.title;
    para.textContent = task.description;
  }
}

//take the id of the second task
const secondId = tasks.at(1).id;
// console.log(secondId);

// find the task inside tha array using id
let findResult = tasks.find((task) => {
  return task.id === secondId;
});

// console.log(findResult);

//create a new array that excludes the task with the particular id or deleting the task
tasks = tasks.filter((task) => {
  return task.id !== secondId;
});
console.log(tasks);

// update task
function updateTask(taskId, newStatus) {
  let findTask = tasks.find((task) => {
    return task.id === taskId;
  });
  if (findTask === undefined) {
    return;
  }
  findTask.status = newStatus;
}

//updateTask(secondId, "todo");
