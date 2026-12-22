

//Create and Return a task
export function createTask(inputTitle, inputDescription, inputStatus) {
  const task = {
    id: crypto.randomUUID(),
    title: inputTitle,
    description: inputDescription,
    status: inputStatus,
  };
  return task;
}

//Task array
export let tasks = [];

// update task
export function updateTask(taskId, newStatus) {
  let findTask = tasks.find((task) => {
    return task.id === taskId;
  });
  if (findTask === undefined) {
    return;
  }
  findTask.status = newStatus;
}

//Delete task
export function deleteTask(taskId) {
  tasks = tasks.filter((task) => {
    return task.id !== taskId;
  });
}

//take the id of the second task
// const secondId = tasks.at(1).id;
