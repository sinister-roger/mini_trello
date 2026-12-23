//Save the tasks array to localStorage
export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Retrieve the saved tasks and convert them back into a javaScript array
export function loadTasks() {
  try {
    let data = JSON.parse(localStorage.getItem("tasks")) ?? [];
    if (Array.isArray(data)) {
      const isValid = data.every((task) => {
        if (task === null || typeof task !== "object") return false;
        return (
          Boolean(task.id) &&
          typeof task.title === "string" &&
          task.title.trim() !== "" &&
          typeof task.description === "string" &&
          ["todo", "in-progress", "done"].includes(task.status)
        );
      });
      if (isValid) {
        return data;
      } else {
        return [];
      }
    } else {
      return [];
    }
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}
