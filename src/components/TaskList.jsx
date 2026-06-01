function TaskList({ tasks, onDeleteTask, onToggleComplete }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={task.completed ? "completed task-item" : "task-item"}>
          <span onClick={() => onToggleComplete(task.id)}>
            {task.text} — {task.priority} Priority
          </span>

          <button onClick={() => onDeleteTask(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;