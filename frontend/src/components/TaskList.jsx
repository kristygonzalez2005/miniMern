import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, disabled }) {

  if (tasks.length === 0) return <p>No hay tareas</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {tasks.map((t) => (
        <TaskItem
          key={t._id} // 👈 mejor usar _id si viene de MongoDB
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}