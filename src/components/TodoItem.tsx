import React from "react"
import Todo from "../models/todo"

const TodoItem: React.FC<{ text: string, key: string, deleteTodo: (key: string) => void }> = (props) => {
    console.log("TodoItem", props)
    return (
        <li onClick={() => props.deleteTodo(props.key)}>{props.text}</li>
    )
}

export default TodoItem