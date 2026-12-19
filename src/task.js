// const task_1 = {
//   title: "making food",
//   description: "cake for birthday",
//   status: "todo",
// };
// const task_2 = {
//   title: "reading manga",
//   description: "vagabond",
//   status: "in-progress",
// };
// const task_3 = {
//   title: "editing a video",
//   description: "intro video for client",
//   status: "done",
// };

// const tasks = [task_1, task_2, task_3];

// console.log(task_1.title);
// console.log(task_2.description);
// console.log(task_3.status);

// console.log(array.length);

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
const tasks = [];
tasks.push(createTask("Buy groceries", "Buy milk and eggs", "todo"));
tasks.push(createTask("do homework", "math algebra", "in-progress"));
tasks.push(createTask("create a video", "intro video", "done"));
// console.log(tasks);

//iterate using loop

for (let task of tasks) {
  //   console.log(task.title);
  //   console.log(task.status);
  // console.log(task.id);
}

//take the id of the second task
const secondId = tasks.at(1).id;
// console.log(secondId);

// find the task inside tha array using id
let findResult = tasks.find((task) => {
  return task.id === secondId;
});

// console.log(findResult);

//create a new array that excludes the task with the particular id
let newTasks = tasks.filter((task) => {
  return task.id !== secondId;
});

console.log(newTasks);
