import { getCurrentProject , projects, setCurrentProject } from "./state.js";

const sidebar = document.querySelector("#sidebar");
const content = document.querySelector("#content");

export function renderProjects() {
    sidebar.innerHTML = "";
    projects.forEach(project => {
        const projectDiv = document.createElement("div");
        projectDiv.textContent = project.title;

        if (project.id === getCurrentProject().id) {
            projectDiv.classList.add("active");
        }
        projectDiv.addEventListener("click" , () => {
            setCurrentProject(project);
            renderProjects();
            renderTodos();
        });
        sidebar.appendChild(projectDiv);
    });

}

export function renderTodos(){
    content.innerHTML = "";

    const projectName = document.createElement("h1");
    projectName.textContent = getCurrentProject().title;
    content.appendChild(projectName);
    getCurrentProject().todos.forEach(todo => {
        const row = document.createElement("div");
        
        const title = document.createElement("span");
        title.textContent = todo.title;
        
        const dueDate = document.createElement("span");
        dueDate.textContent = todo.dueDate;
        
        row.append(title ,dueDate)
        content.appendChild(row);
    })
}