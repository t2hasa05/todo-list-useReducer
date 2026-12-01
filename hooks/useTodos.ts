import { useReducer, useState } from "react";
import { initialState, todosReducer, TodosState } from "../reducers/todoReducer";
import { Task } from "../types/Task";

export type useTodosResult = {
    todos: TodosState
    input: string
    setInput: (input: string) => void
    addTodo: () => void
    removeTodo: (id: string) => void
    toggleTodo: (id: string) => void
}

export function useTodos(): useTodosResult {
    const [input, setInput] = useState<string>("")
    const [todos, dispatch] = useReducer(todosReducer, initialState)

    function handleAddTodo() {
        if (!input.trim()) return
        const newTask: Task = { 
            id: Date.now().toString(),
            text: input,
            completed: false 
        }
        dispatch({ type: 'ADD_TODO', task: newTask})
        setInput("")
    }

    return {
        todos,
        input,
        setInput,
        addTodo: handleAddTodo,
        removeTodo: (id: string) => dispatch({ type: 'REMOVE_TODO', id }),
        toggleTodo: (id: string) => dispatch({ type: 'TOGGLE_TODO', id })
    }
}
