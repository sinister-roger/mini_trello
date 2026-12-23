//Save the tasks array to localStorage
export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Retrieve the saved tasks and convert them back into a javaScript array
export function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) ?? [];
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}
