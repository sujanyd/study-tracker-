import React from 'react';

interface TimerProps {
  timeLeft: number;
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  mode: 'pomodoro' | 'shortBreak' | 'longBreak';
  onModeChange: (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => void;
  darkMode: boolean;
}

const Timer: React.FC<TimerProps> = ({
  timeLeft,
  isRunning,
  onStart,
  onPause,
  onReset,
  mode,
  onModeChange,
  darkMode,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeLabel = (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    switch (mode) {
      case 'pomodoro': return 'Pomodoro 25 min';
      case 'shortBreak': return 'Short Break 5 min';
      case 'longBreak': return 'Long Break 15 min';
    }
  };

  return (
    <div className="text-center">
      <h2 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-white'}`}>Pomodoro Timer</h2>
      <div className="mb-6">
        <select
          value={mode}
          onChange={(e) => onModeChange(e.target.value as 'pomodoro' | 'shortBreak' | 'longBreak')}
          className={`w-full p-3 ${darkMode ? 'bg-gray-800/50 text-white border-gray-600' : 'bg-white/20 text-white border-white/30'} border rounded-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300`}
        >
          <option value="pomodoro">Pomodoro 25 min</option>
          <option value="shortBreak">Short Break 5 min</option>
          <option value="longBreak">Long Break 15 min</option>
        </select>
      </div>
      <div className={`text-8xl font-mono font-bold mb-8 drop-shadow-lg ${darkMode ? 'text-white' : 'text-white'}`}>
        {formatTime(timeLeft)}
      </div>
      <div className="flex justify-center gap-4">
        {!isRunning ? (
          <button
            onClick={onStart}
            className="px-8 py-3 bg-green-500 text-white font-semibold rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:shadow-xl hover:scale-105"
          >
            Start
          </button>
        ) : (
          <button
            onClick={onPause}
            className="px-8 py-3 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition-all duration-300 hover:shadow-xl hover:scale-105"
          >
            Pause
          </button>
        )}
        <button
          onClick={onReset}
          className="px-8 py-3 bg-red-500 text-white font-semibold rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
