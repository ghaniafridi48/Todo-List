export function createTodo(title,description,dueDate,priority = 'medium') {
    return {
        id: crypto.randomUUID(),
        title,
        description,
        dueDate,
        priority,
        createdAt: new Date(),
        done: false,
    };    
}