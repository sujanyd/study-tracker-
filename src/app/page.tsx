
"use client";
import Timer from '@/components/Timer';
import TaskList from '@/components/TaskList';
import { useTimer } from '@/hooks/useTimer';
import { useState, useEffect } from 'react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [mode, setMode] = useState<'pomodoro' | 'shortBreak' | 'longBreak'>('pomodoro');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  const [initialTimeLeft, setInitialTimeLeft] = useState<number | undefined>(undefined);
  const [initialIsRunning, setInitialIsRunning] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedMode = (localStorage.getItem('focusForest-mode') as 'pomodoro' | 'shortBreak' | 'longBreak') || 'pomodoro';
    const savedTasks = JSON.parse(localStorage.getItem('focusForest-tasks') || '[]');
    const savedDarkMode = localStorage.getItem('focusForest-darkMode') === 'true';
    const savedTimeLeft = parseInt(localStorage.getItem('focusForest-timeLeft') || '0');
    const savedIsRunning = localStorage.getItem('focusForest-isRunning') === 'true';
    const savedStartTime = parseInt(localStorage.getItem('focusForest-startTime') || '0');

    setMode(savedMode);
    setTasks(savedTasks);
    setDarkMode(savedDarkMode);

    // If timer was running, calculate elapsed time and continue
    if (savedIsRunning && savedStartTime && savedTimeLeft > 0) {
      const elapsed = Math.floor((Date.now() - savedStartTime) / 1000);
      const remaining = Math.max(0, savedTimeLeft - elapsed);
      if (remaining > 0) {
        setInitialTimeLeft(remaining);
        setInitialIsRunning(true);
      } else {
        // Timer completed while away
        localStorage.removeItem('focusForest-isRunning');
        localStorage.removeItem('focusForest-startTime');
      }
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('focusForest-darkMode', newDarkMode.toString());
  };

  const getTimeForMode = (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    switch (mode) {
      case 'pomodoro': return 1500; // 25 min
      case 'shortBreak': return 300; // 5 min
      case 'longBreak': return 900; // 15 min
      default: return 1500;
    }
  };

  const totalTime = getTimeForMode(mode);
  const { timeLeft, isRunning, start, pause, reset } = useTimer(totalTime, () => {
    // On complete, perhaps play sound or show notification
    console.log('Session completed!');
  }, initialTimeLeft);

  // Auto-start if it was running
  useEffect(() => {
    if (initialIsRunning && !isRunning) {
      start();
      setInitialIsRunning(false);
    }
  }, [initialIsRunning, isRunning, start]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('focusForest-mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('focusForest-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focusForest-timeLeft', timeLeft.toString());
    localStorage.setItem('focusForest-isRunning', isRunning.toString());
    if (isRunning) {
      localStorage.setItem('focusForest-startTime', Date.now().toString());
    } else {
      localStorage.removeItem('focusForest-startTime');
    }
  }, [timeLeft, isRunning]);

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' : 'bg-gradient-to-br from-green-200 via-blue-200 to-purple-300'} relative overflow-hidden ${darkMode ? 'dark' : ''}`}>
      {/* Floating light blobs - adjusted for dark mode */}
      <div className={`absolute top-10 left-10 w-32 h-32 ${darkMode ? 'bg-white/10' : 'bg-white/20'} rounded-full blur-xl animate-pulse`}></div>
      <div className={`absolute top-40 right-20 w-24 h-24 ${darkMode ? 'bg-blue-500/20' : 'bg-blue-300/30'} rounded-full blur-lg animate-bounce`}></div>
      <div className={`absolute bottom-20 left-1/4 w-40 h-40 ${darkMode ? 'bg-purple-500/10' : 'bg-purple-300/20'} rounded-full blur-2xl animate-pulse`}></div>
      <div className={`absolute top-1/2 left-1/2 w-20 h-20 ${darkMode ? 'bg-green-500/15' : 'bg-green-400/25'} rounded-full blur-lg animate-pulse`}></div>

      {/* Header */}
      <header className="text-center py-12 relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-4">
          <h1 className={`text-6xl font-bold drop-shadow-lg ${darkMode ? 'text-white' : 'text-white'}`}>🌳 FocusForest</h1>
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${darkMode ? 'bg-yellow-400 text-gray-900' : 'bg-gray-800 text-yellow-400'} shadow-lg`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
        <p className={`text-xl mt-2 font-light ${darkMode ? 'text-gray-300' : 'text-white/80'}`}>Grow your productivity forest. Stay focused. Gamify your study.</p>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row justify-center items-start gap-8 px-8 pb-16 relative z-10">
        {/* Pomodoro Timer Card */}
        <div className={`backdrop-blur-lg ${darkMode ? 'bg-black/30 border-white/20' : 'bg-white/20 border-white/30'} rounded-3xl shadow-2xl p-8 w-full md:w-96 border transition-all duration-300 hover:shadow-3xl`}>
          <Timer
            timeLeft={timeLeft}
            isRunning={isRunning}
            onStart={start}
            onPause={pause}
            onReset={reset}
            mode={mode}
            onModeChange={setMode}
            darkMode={darkMode}
          />
        </div>

        {/* Task List Card */}
        <div className={`backdrop-blur-lg ${darkMode ? 'bg-black/30 border-white/20' : 'bg-white/20 border-white/30'} rounded-3xl shadow-2xl p-8 w-full md:w-96 border transition-all duration-300 hover:shadow-3xl`}>
          <TaskList
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            darkMode={darkMode}
          />
        </div>
      </main>

      {/* Floating decorations */}
      <div className="absolute bottom-8 right-8 text-6xl animate-bounce">🍃</div>
      <div className="absolute bottom-16 left-8 text-4xl animate-pulse">🌸</div>
      <div className="absolute top-20 left-8 text-5xl animate-bounce" style={{ animationDelay: '1s' }}>🌿</div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-pulse { animation: pulse 3s infinite; }
        .animate-bounce { animation: bounce 2s infinite; }
      `}</style>
    </div>
  );
}
