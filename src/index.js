import { loadTasks } from "./storage.js";
import { setTasks } from "./task.js";
import { renderTasks } from "./dom.js";

const loadedTask = loadTasks(); 
setTasks(loadedTask); 
renderTasks(); 

