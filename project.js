export function project(title,description) {
    return{
        id: crypto.randomUUID(),
        title,
        description,
        todos: [],
    }
}