import { useState } from "react";
import { createTask } from "../api/tasks";

export default function AddTaskForm({ onAdd }) {
    const [title, setTitle] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        if (!title) return;

        const newTask = await createTask({ title, completed: false });
        onAdd(newTask);
        setTitle("");
    };

    return (
        <form onSubmit={submit}>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nouvelle tâche..."
            />
            <button type="submit">Ajouter</button>
        </form>
    );
}
