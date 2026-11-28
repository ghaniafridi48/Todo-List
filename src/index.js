import "./style.css";
import { renderProjects, renderTodos } from "./dom.js";
import { projects, addProject, setCurrentProject, getCurrentProject } from "./state.js";
import { createTodo } from "./todo.js";
import { addTodoToProject, toggleDone, moveTodo } from "./logic.js";

if (projects.length === 0) {
    const defaultProject = addProject("Default");
    setCurrentProject(defaultProject);
}
renderProjects();
renderTodos();