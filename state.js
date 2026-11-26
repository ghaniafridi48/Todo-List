import { createProject } from "./project.js";
export const projects = [];
let currentProject = null;

export function getCurrentProject() {
    return currentProject; 
}

export function setCurrentProject(project) {
    currentProject = project;
}

export function addProject(title) {
    const project = createProject(title);
    projects.push(project);
    return project;
}

export function moveTodo(todo, fromProject, toProject) {
    if (fromProject.id === toProject.id) return;

    removeTodoFromProject(todo, fromProject);
    addTodoToProject(todo, toProject);
}