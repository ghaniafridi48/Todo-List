import { getCurrentProject , projects, setCurrentProject } from "./state.js";

const sidebar = document.querySelector("#sidebar");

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
        });
        sidebar.appendChild(projectDiv);
    });

}
