import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard({
  tasks,
  onAddTask,
  onDeleteTask,
  onToggleComplete,
  onClearCompleted,
}) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Add and manage your tasks for the week.</p>

      <TaskForm onAddTask={onAddTask} />

      <div className="counter">
        <p>Total Tasks: {tasks.length}</p>
        <p>Active Tasks: {activeCount}</p>
        <p>Completed Tasks: {completedCount}</p>
      </div>

      <button onClick={onClearCompleted} className="clear-button">
        Clear Completed Tasks
      </button>

      {tasks.length === 0 ? (
        <p className="empty-message">No tasks yet. Add one above!</p>
      ) : (
        <TaskList
          tasks={tasks}
          onDeleteTask={onDeleteTask}
          onToggleComplete={onToggleComplete}
        />
      )}
    </div>
  );
}

export default Dashboard;