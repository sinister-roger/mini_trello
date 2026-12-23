//Save the tasks array to localStorage
export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Retrieve the saved tasks and convert them back into a javaScript array
export function loadTasks() {
  try {
    let data = JSON.parse(localStorage.getItem("tasks")) ?? [];
    if (Array.isArray(data)) {
      return data;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}
