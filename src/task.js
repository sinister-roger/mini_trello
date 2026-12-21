const toDo = document.querySelector("#todo-list");
const inProgress = document.querySelector("#in-progress-list");
const doneTask = document.querySelector("#done-list");

// selecting the form inputs
const form = document.querySelector("form");
const taskTitle = document.querySelector("#task-title");
const taskDescription = document.querySelector("#description");
const taskStatus = document.querySelector("#task-status");

//Eventlistener for form
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let inputTitle;
  let inputDescription;
  let inputStatus;
  inputTitle = taskTitle.value;
  inputDescription = taskDescription.value;
  inputStatus = taskStatus.value;

  //stopping user to put empty value
  if (inputTitle.trim() === "") return;

  const value = createTask(inputTitle, inputDescription, inputStatus);
  tasks.push(value);

  renderTasks();

  //reset the form cab be reset with the .value
  form.reset();
});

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

let tasks = [];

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

//take the id of the second task
// const secondId = tasks.at(1).id;

// updateTask(secondId, "done");

function renderTasks() {
  toDo.textContent = "";
  inProgress.textContent = "";
  doneTask.textContent = "";

  for (let task of tasks) {
    //create elements for to-do
    const div = document.createElement("div");
    const taskElement = document.createElement("h3");
    const para = document.createElement("p");

    const delButton = document.createElement("button");
    div.appendChild(taskElement);
    div.appendChild(para);
    div.appendChild(delButton);

    taskElement.textContent = task.title;
    para.textContent = task.description;
    delButton.textContent = "Delete";

    if (task.status === "todo") {
      toDo.appendChild(div);
    } else if (task.status === "in-progress") {
      inProgress.appendChild(div);
    } else {
      doneTask.appendChild(div);
    }

    delButton.addEventListener("click", () => {
      let taskId = task.id;
      tasks = tasks.filter((task) => {
        return task.id !== taskId;
      });

      renderTasks();
    });
  }
}

// find the task inside tha array using id
// let findResult = tasks.find((task) => {
//   return task.id === secondId;
// });

// deleting the task
// tasks = tasks.filter((task) => {
//   return task.id !== secondId;
// });
// console.log(tasks);
