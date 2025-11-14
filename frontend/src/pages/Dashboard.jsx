import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getTasks } from "../api/tasks";
import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState({});

    useEffect(() => {
        async function load() {
            const data = await getTasks();
            setTasks(data);
        }
        load();
    }, []);

    return (
        <div>
            <h1>Bonjour {user.displayName} 👋</h1>

            <button onClick={logout}>Se déconnecter</button>

            <AddTaskForm onAdd={(t) => setTasks((prev) => ({ ...prev, [t.id]: t }))} />

            <TaskList tasks={tasks} />
        </div>
    );
}
