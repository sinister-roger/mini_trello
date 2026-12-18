const task_1 = {
  title: "making food",
  description: "cake for birthday",
  status: "todo",
};
const task_2 = {
  title: "reading manga",
  description: "vagabond",
  status: "in-progress",
};
const task_3 = {
  title: "editing a video",
  description: "intro video for client",
  status: "done",
};

const tasks = [task_1, task_2, task_3];

// console.log(task_1.title);
// console.log(task_2.description);
// console.log(task_3.status);

// console.log(array.length);

function createTask(inputTitle, inputDescription, inputStatus) {
  const task = {
    title: inputTitle,
    description: inputDescription,
    status: inputStatus,
  };
  return task;
}

// console.log(createTask("Buy groceries", "Buy milk and eggs", "todo"));
