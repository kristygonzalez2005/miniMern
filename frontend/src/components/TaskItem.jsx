export default function TaskItem({ task, onToggle, onDelete, disabled }) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 10,
        borderBottom: "1px solid #ddd",
        borderRadius: 8,
        marginBottom: 8,
      }}
    >
      <label
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task)}
          disabled={disabled} 
        />

        <span
          style={{
            textDecoration: task.done ? "line-through" : "none",
          }}
        >
          {task.title}
        </span>
      </label>

      <button onClick={() => onDelete(task._id)} disabled={disabled}>
        Eliminar
      </button>
    </li>
  );
}