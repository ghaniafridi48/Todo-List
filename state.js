import { createProject } from "./project.js";
export const projects = [];
let currentProject = null;

export function getCurrentProject() {
    return currentProject; 
}

export function setCurrentProject(project) {
    currentProject = project;
}
