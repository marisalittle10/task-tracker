import TaskList from "../components/TaskList";

function CompletedTasks({
  tasks,
  onDeleteTask,
  onToggleComplete,
  onClearCompleted,
}) {
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div>
      <h2>Completed Tasks</h2>
      <p>These are the tasks you have already finished.</p>

      <button onClick={onClearCompleted} className="clear-button">
        Clear Completed Tasks
      </button>

      {completedTasks.length === 0 ? (
        <p className="empty-message">No completed tasks yet.</p>
      ) : (
        <TaskList
          tasks={completedTasks}
          onDeleteTask={onDeleteTask}
          onToggleComplete={onToggleComplete}
        />
      )}
    </div>
  );
}

export default CompletedTasks;