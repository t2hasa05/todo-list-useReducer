import { Task } from "../types/Task"

export type TodosState = Task[]

export type TodosAction =
    | {type: 'ADD_TODO'; task: Task}
    | {type: 'REMOVE_TODO'; id: string}
    | {type: 'TOGGLE_TODO'; id: string}

export const initialState: TodosState = []

export function todosReducer (state: TodosState, action: TodosAction): TodosState {
    switch (action.type) {
        case 'ADD_TODO':
            return [...state, action.task]
        case 'REMOVE_TODO':
            return state.filter(task => task.id !== action.id)
        case 'TOGGLE_TODO':
            return state.map(task =>
                task.id === action.id
                ? {...task, completed: !task.completed}
                : task
            )
        default:
            return state;
    }
}