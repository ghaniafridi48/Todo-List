export function toggleDone(todo) {
    todo.done = !todo.done ;
}

export function addTodoToProject(todo , project ){
    project.todos.push(todo);
} 

export function removeTodoFromProject(todo, project) {
    project.todos = project.todos.filter(item => item.id !== todo.id);
}

export function moveTodo(todo, fromProject, toProject) {
    if (fromProject.id === toProject.id) return;

    removeTodoFromProject(todo, fromProject);
    addTodoToProject(todo, toProject);
}