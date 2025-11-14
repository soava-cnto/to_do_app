export default function TaskList({ tasks }) {
    return (
        <ul>
            {Object.entries(tasks).map(([id, task]) => (
                <li key={id}>
                    {task.title} {task.completed ? "✔️" : ""}
                </li>
            ))}
        </ul>
    );
}
