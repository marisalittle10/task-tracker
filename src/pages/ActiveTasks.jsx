import TaskList from "../components/TaskList";

function ActiveTasks({ tasks, onDeleteTask, onToggleComplete }) {
  const activeTasks = tasks.filter((task) => !task.completed);

  return (
    <div>
      <h2>Active Tasks</h2>
      <p>These are the tasks that still need to be completed.</p>

      {activeTasks.length === 0 ? (
        <p className="empty-message">No active tasks right now.</p>
      ) : (
        <TaskList
          tasks={activeTasks}
          onDeleteTask={onDeleteTask}
          onToggleComplete={onToggleComplete}
        />
      )}
    </div>
  );
}

export default ActiveTasks;