import React, { useState } from 'react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onAddTask: (task: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  darkMode: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onAddTask, onToggleTask, onDeleteTask, darkMode }) => {
  const [newTask, setNewTask] = useState('');

  const handleAdd = () => {
    if (newTask.trim()) {
      onAddTask(newTask);
      setNewTask('');
    }
  };

  return (
    <div>
      <h2 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-white'}`}>Study Tasks</h2>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a study task..."
          className={`flex-1 p-3 ${darkMode ? 'bg-gray-800/50 text-white placeholder-gray-400 border-gray-600' : 'bg-white/20 text-white placeholder-white/70 border-white/30'} border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300`}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button
          onClick={handleAdd}
          className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-600 transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          Add
        </button>
      </div>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li key={task.id} className={`flex items-center gap-3 p-3 ${darkMode ? 'bg-gray-800/30' : 'bg-white/10'} rounded-lg backdrop-blur-sm transition-all duration-300 hover:bg-opacity-20`}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleTask(task.id)}
              className={`w-5 h-5 ${darkMode ? 'text-blue-400 bg-gray-700 border-gray-500' : 'text-blue-600 bg-white/20 border-white/30'} rounded focus:ring-white/50`}
            />
            <span className={`flex-1 ${task.completed ? 'line-through opacity-50' : ''} ${darkMode ? 'text-white' : 'text-white'}`}>
              {task.text}
            </span>
            <button
              onClick={() => onDeleteTask(task.id)}
              className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
