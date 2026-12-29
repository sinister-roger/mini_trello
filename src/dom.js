import { tasks, createTask, updateTask, deleteTask, editTask } from "./task.js";
import { saveTasks } from "./storage.js";

const toDo = document.querySelector("#todo-list");
const inProgress = document.querySelector("#in-progress-list");
const doneTask = document.querySelector("#done-list");

// selecting the form inputs
const mainContent = document.querySelector("main");
const form = document.querySelector("#main-form");
const taskTitle = document.querySelector("#task-title");
const taskDescription = document.querySelector("#description");
const taskStatus = document.querySelector("#task-status");

//element for edit-modal form
const modalOverlay = document.querySelector("#modal-overlay");
const modalForm = document.querySelector("#modal-form");
const modalTitle = document.querySelector("#modal-title");
const modalTextarea = document.querySelector("#modal-textarea");
const cancel = document.querySelector(".cancel");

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

// store id for saving modal-pop up form
let storedId;

// store focused element for keyboard focus
let storedElement;

//show task to webpage
export function renderTasks() {
  //reset the todo, inprogress and done lists
  toDo.textContent = "";
  inProgress.textContent = "";
  doneTask.textContent = "";

  for (let task of tasks) {
    //create elements for task heading and description
    const div = document.createElement("div");
    const taskElement = document.createElement("h3");
    const para = document.createElement("p");

    // add class for div
    div.classList.add("taskCard");

    //add attribute for div
    div.setAttribute("draggable", "true");

    //element for delete button
    const delButton = document.createElement("button");
    //add class for delbutton
    delButton.classList.add("delButton");

    //element for update drop-down menu
    const select = document.createElement("select");
    const option1 = document.createElement("option");
    const option2 = document.createElement("option");
    const option3 = document.createElement("option");

    //element for edit button
    const editButton = document.createElement("button");

    //add data attributes: give data-task-id attribute to editButton
    editButton.dataset.taskId = task.id;

    //add class for edit button
    editButton.classList.add("editButton");

    //append element according to UI
    div.appendChild(taskElement);
    div.appendChild(para);
    div.appendChild(select);
    select.appendChild(option1);
    select.appendChild(option2);
    select.appendChild(option3);

    div.appendChild(editButton);
    div.appendChild(delButton);

    // give element names
    taskElement.textContent = task.title;
    para.textContent = task.description;
    editButton.textContent = "Edit";
    delButton.textContent = "Delete";

    option1.textContent = "todo";
    option2.textContent = "in-progress";
    option3.textContent = "done";

    //giving value
    option1.value = "todo";
    option2.value = "in-progress";
    option3.value = "done";

    // update the user status input to the update drop-down menu
    select.value = task.status;

    //append value according to the task's status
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

    //eventlistener for edit button (modal-form)
    editButton.addEventListener("click", () => {
      modalOverlay.style.display = "block";
      modalTitle.value = task.title;
      modalTextarea.value = task.description;
      storedId = task.id;
      storedElement = document.activeElement;
      mainContent.inert = true;
      modalTitle.focus();
      // console.log(storedElement);
    });

    //eventListener for delete  button
    delButton.addEventListener("click", () => {
      deleteTask(task.id);
      saveTasks(tasks);
      renderTasks();
    });

    //eventListener: dragstart event on taskcard; when dropping start
    div.addEventListener("dragstart", function (event) {
      // console.log("on");
      event.dataTransfer.setData("text/plain", task.id);
    });
  }
}

//eventListener: dragover event on todo element or list: allow dropping
toDo.addEventListener("dragover", function (event) {
  event.preventDefault();
  // console.log("dragging works on console");
});

//eventListener: dragover event on inprogress element or list: allow dropping
inProgress.addEventListener("dragover", function (event) {
  event.preventDefault();
  // console.log("dragging works on console");
});

//eventListener: dragover event on done element or list: allow dropping
doneTask.addEventListener("dragover", function (event) {
  event.preventDefault();
  // console.log("dragging works on console");
});

//eventListener: drop event on todo: when item is dropped
toDo.addEventListener("drop", function (event) {
  event.preventDefault();
  const id = event.dataTransfer.getData("text/plain");
  // console.log(id);
  updateTask(id, "todo");
  saveTasks(tasks);
  renderTasks();
});

//eventListener: drop event on inProgress: when item is dropped
inProgress.addEventListener("drop", function (event) {
  event.preventDefault();
  const id = event.dataTransfer.getData("text/plain");
  // console.log(id);
  updateTask(id, "in-progress");
  saveTasks(tasks);
  renderTasks();
});

//eventListener: drop event on doneTask: when item is dropped
doneTask.addEventListener("drop", function (event) {
  event.preventDefault();
  const id = event.dataTransfer.getData("text/plain");
  // console.log(id);
  updateTask(id, "done");
  saveTasks(tasks);
  renderTasks();
});

//eventListener for cancel button (modal-form)
cancel.addEventListener("click", () => {
  modalOverlay.style.display = "none";
  // focus on keyboard active button after cancel
  mainContent.inert = false;
  storedElement.focus();
});

//eventlistener for modal form for save button
modalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let editTitle;
  let editDescription;

  editTitle = modalTitle.value;
  editDescription = modalTextarea.value;

  //stopping user to put empty value
  if (editTitle.trim() === "") return;

  editTask(storedId, editTitle, editDescription);
  saveTasks(tasks);
  renderTasks();
  mainContent.inert = false;
  modalOverlay.style.display = "none";

  // find the new edit button using button data attribute.
  const buttonElement = document.querySelector(`[data-task-id="${storedId}"]`);

  // console.log(buttonElement);
  buttonElement.focus();

  modalForm.reset();
});

//eventListener: background overlay disappear when click on it
modalOverlay.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) {
    modalOverlay.style.display = "none";
    // focus on keyboard active button after cancel
    mainContent.inert = false;
    storedElement.focus();
  }
});

// eventlistener: background overlay disappear when click esc
document.addEventListener("keydown", (event) => {
  if (
    getComputedStyle(modalOverlay).display === "block" &&
    event.key === "Escape"
  ) {
    modalOverlay.style.display = "none";
    // focus on keyboard active button after cancel
    mainContent.inert = false;
    storedElement.focus();
  }
});

//eventListener: when press tab it should revolve around in the modal form
modalForm.addEventListener("keydown", (event) => {
  const focusableElements = modalForm.querySelectorAll(
    "input:not([disabled]), textarea:not([disabled]), button:not([disabled])",
  );
  if (event.key === "Tab") {
    if (event.shiftKey && document.activeElement === modalTitle) {
      event.preventDefault();
      focusableElements[focusableElements.length - 1].focus();
    } else {
      if (document.activeElement === cancel) {
        event.preventDefault();
        focusableElements[0].focus();
      }
    }
  }
});
