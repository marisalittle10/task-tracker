function TaskItem({ task, onDeleteTask, onToggleComplete }) {
  return (
    <li className={task.completed ? "task completed" : "task"}>
      <span onClick={() => onToggleComplete(task.id)}>
        {task.text}
      </span>

      <button onClick={() => onDeleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;