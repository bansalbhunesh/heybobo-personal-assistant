import { useEffect, useMemo, useState } from 'react';
import { tasksAPI, clearAuth } from '../api';
import TaskItem from '../components/TaskItem';
import WeatherCard from '../components/WeatherCard';
import QuickButtons from '../components/QuickButtons';
import AnalyticsCard from '../components/AnalyticsCard';
import SmartSuggestions from '../components/SmartSuggestions';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Initialize user data
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/login';
  };

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await tasksAPI.getAll();
      
      if (response.success) {
        setTasks(response.data || []);
        console.log('Tasks loaded:', response.data?.length || 0);
      } else {
        setError('Failed to load tasks');
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTaskText.trim()) return;
    
    try {
      const taskData = {
        title: newTaskText.trim(),
        dueDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
        status: 'pending',
        priority: 'medium',
        category: 'personal'
      };
      
      const response = await tasksAPI.create(taskData);
      
      if (response.success) {
        setTasks(prev => [response.data, ...prev]);
        setNewTaskText('');
        console.log('Task created successfully');
      } else {
        setError('Failed to create task');
      }
    } catch (error) {
      console.error('Failed to add task:', error);
      setError('Failed to add task. Please try again.');
    }
  };

  const toggleTask = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    
    try {
      const response = await tasksAPI.update(task._id, { status: newStatus });
      
      if (response.success) {
        setTasks(prev => prev.map(t => t._id === task._id ? response.data : t));
        console.log('Task status updated');
      } else {
        setError('Failed to update task');
      }
    } catch (error) {
      console.error('Failed to toggle task:', error);
      setError('Failed to update task. Please try again.');
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await tasksAPI.delete(id);
      
      if (response.success) {
        setTasks(prev => prev.filter(t => t._id !== id));
        console.log('Task deleted successfully');
      } else {
        setError('Failed to delete task');
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
      setError('Failed to delete task. Please try again.');
    }
  };

  const pending = useMemo(() => tasks.filter(t => t.status === 'pending'), [tasks]);
  const completed = useMemo(() => tasks.filter(t => t.status === 'completed'), [tasks]);
  const inProgress = useMemo(() => tasks.filter(t => t.status === 'in-progress'), [tasks]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
    // Voice recognition logic will be implemented
  };

  return (
    <div className={`min-h-screen p-6 ${darkMode ? 'dark' : ''}`}>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-6xl font-extrabold text-white text-glow mb-2">
              {getGreeting()}, {user?.name || 'Friend'}! 👋
            </h1>
            <p className="text-white/80 text-lg">
              Ready to make today amazing? Let's get things done together!
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={toggleDarkMode}
              className="btn text-white hover:bg-white/20"
              title="Toggle Dark Mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={toggleVoice}
              className={`btn text-white hover:bg-white/20 ${voiceEnabled ? 'pulse-glow' : ''}`}
              title="Voice Commands"
            >
              🎤
            </button>
            <button 
              onClick={() => setShowAnalytics(!showAnalytics)}
              className="btn text-white hover:bg-white/20"
              title="Analytics"
            >
              📊
            </button>
            <button 
              onClick={handleLogout}
              className="btn bg-red-500/80 text-white hover:bg-red-600/80"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="card bg-red-500/20 border-red-500/50 text-red-100">
            <div className="flex items-center justify-between">
              <span>{error}</span>
              <button 
                onClick={() => setError('')}
                className="text-red-300 hover:text-red-100 text-xl"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Analytics Card */}
        {showAnalytics && (
          <AnalyticsCard 
            tasks={tasks} 
            pending={pending} 
            completed={completed} 
            inProgress={inProgress} 
          />
        )}

        {/* Smart Suggestions */}
        <SmartSuggestions tasks={tasks} onAddTask={addTask} />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tasks Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pending Tasks Card */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📋</span>
                  <h2 className="font-bold text-2xl text-white">Pending Tasks</h2>
                  <span className="bg-yellow-500/20 text-yellow-200 px-3 py-1 rounded-full text-sm">
                    {pending.length}
                  </span>
                </div>
                <button 
                  onClick={() => setNewTaskText('')}
                  className="btn text-white hover:bg-white/20"
                >
                  + Add Task
                </button>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="loading-spinner w-8 h-8 mx-auto mb-4"></div>
                    <p className="text-white/70">Loading tasks...</p>
                  </div>
                ) : pending.length ? (
                  pending.map(t => (
                    <TaskItem key={t._id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">🎉</div>
                    <p className="text-white/70 text-lg">No pending tasks! You're all caught up!</p>
                  </div>
                )}
              </div>
            </div>

            {/* In Progress Tasks */}
            {inProgress.length > 0 && (
              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">⚡</span>
                  <h3 className="font-bold text-xl text-white">In Progress</h3>
                  <span className="bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-sm">
                    {inProgress.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {inProgress.map(t => (
                    <TaskItem key={t._id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weather Card */}
            <WeatherCard city="Delhi" />
            
            {/* Quick Stats */}
            <div className="card">
              <h3 className="font-bold text-xl text-white mb-4 flex items-center gap-2">
                📊 Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Total Tasks</span>
                  <span className="text-white font-bold">{tasks.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Completed</span>
                  <span className="text-green-400 font-bold">{completed.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Completion Rate</span>
                  <span className="text-blue-400 font-bold">
                    {tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced AI Assistant Section */}
        <div className="flex justify-center my-12">
          <div className="relative">
            {/* Animated AI Character */}
            <div className="w-80 h-80 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full flex items-center justify-center shadow-2xl pulse-glow">
              <div className="text-center">
                <div className="text-8xl mb-4 animate-bounce">🤖</div>
                <div className="text-2xl font-bold text-white text-glow">Hey Bobo</div>
                <div className="text-white/70 text-sm mt-2">Your AI Assistant</div>
              </div>
            </div>
            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-yellow-400/50 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-green-400/50 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 -left-8 w-6 h-6 bg-blue-400/50 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/4 -right-8 w-4 h-4 bg-pink-400/50 rounded-full animate-pulse delay-1500"></div>
          </div>
        </div>

        {/* Enhanced Input Section */}
        <div className="card max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">What can I help you with today?</h3>
            <p className="text-white/70">Add a task, ask a question, or use voice commands</p>
          </div>
          <div className="flex items-center gap-4">
            <input 
              className="input flex-1 text-white placeholder-white/70" 
              placeholder="Hey Bobo, remind me to..." 
              value={newTaskText} 
              onChange={e => setNewTaskText(e.target.value)} 
              onKeyDown={e => e.key === 'Enter' && addTask()} 
            />
            <button 
              className={`btn text-white hover:bg-white/20 ${voiceEnabled ? 'pulse-glow' : ''}`}
              onClick={addTask}
              disabled={!newTaskText.trim()}
              title="Add Task"
            >
              <span className="text-2xl">➕</span>
            </button>
            <button 
              className={`btn text-white hover:bg-white/20 ${voiceEnabled ? 'pulse-glow' : ''}`}
              onClick={toggleVoice}
              title="Voice Input"
            >
              <span className="text-2xl">🎤</span>
            </button>
          </div>
          {voiceEnabled && (
            <div className="mt-4 p-4 bg-green-500/20 rounded-2xl border border-green-500/50">
              <p className="text-green-200 text-center">🎤 Voice recognition is active. Speak your task!</p>
            </div>
          )}
        </div>

        {/* Enhanced Quick Buttons */}
        <QuickButtons onAddTask={addTask} />
      </div>
    </div>
  );
}
