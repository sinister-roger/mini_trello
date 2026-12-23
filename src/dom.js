import { tasks, createTask, updateTask, deleteTask } from "./task.js";
import { saveTasks } from "./storage.js";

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

  saveTasks(tasks);
  renderTasks();

  //reset the form cab be reset with the .value
  form.reset();
});

//show task to webpage
export function renderTasks() {
  toDo.textContent = "";
  inProgress.textContent = "";
  doneTask.textContent = "";

  for (let task of tasks) {
    //create elements for to-do
    const div = document.createElement("div");
    const taskElement = document.createElement("h3");
    const para = document.createElement("p");

    //element for delete button
    const delButton = document.createElement("button");
    div.appendChild(taskElement);
    div.appendChild(para);
    div.appendChild(delButton);

    //element for update drop-down menu
    const select = document.createElement("select");
    const option1 = document.createElement("option");
    const option2 = document.createElement("option");
    const option3 = document.createElement("option");

    select.appendChild(option1);
    select.appendChild(option2);
    select.appendChild(option3);

    div.appendChild(select);

    option1.textContent = "todo";
    option2.textContent = "in-progress";
    option3.textContent = "done";

    option1.value = "todo";
    option2.value = "in-progress";
    option3.value = "done";

    // update the user status input to the update drop-down menu
    select.value = task.status;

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

    //eventlistener for select drop-down change
    select.addEventListener("change", () => {
      updateTask(task.id, select.value);
      saveTasks(tasks);
      renderTasks();
    });

    //delete task
    delButton.addEventListener("click", () => {
      deleteTask(task.id);
      saveTasks(tasks);
      renderTasks();
    });
  }
}
