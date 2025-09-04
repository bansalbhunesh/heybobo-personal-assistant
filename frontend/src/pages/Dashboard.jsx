import { useEffect, useMemo, useState } from 'react';
import { tasksAPI, clearAuth } from '../api';
import TaskItem from '../components/TaskItem';
import WeatherCard from '../components/WeatherCard';
import QuickButtons from '../components/QuickButtons';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
        setTasks(response.tasks || []);
        console.log('Tasks loaded:', response.tasks?.length || 0);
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
        time: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
        status: 'Pending'
      };
      
      const response = await tasksAPI.create(taskData);
      
      if (response.success) {
        setTasks(prev => [response.task, ...prev]);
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
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    
    try {
      const response = await tasksAPI.update(task._id, { status: newStatus });
      
      if (response.success) {
        setTasks(prev => prev.map(t => t._id === task._id ? response.task : t));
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

  const pending = useMemo(() => tasks.filter(t => t.status === 'Pending'), [tasks]);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Greeting */}
        <div className="flex justify-between items-center">
          <h1 className="text-5xl font-extrabold text-blue-900">
            Good morning, {user?.name || 'Friend'}
          </h1>
          <button 
            onClick={handleLogout}
            className="btn bg-red-500 text-white hover:bg-red-600 px-4 py-2"
          >
            Logout
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
            <button 
              onClick={() => setError('')}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        )}

        {/* Tasks and Weather Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pending Tasks Card */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">⚠️</span>
              <h2 className="font-bold text-xl text-gray-700">Pending tasks</h2>
            </div>
            <div className="space-y-3">
              {loading ? (
                <div className="text-center py-4">Loading...</div>
              ) : pending.length ? (
                pending.map(t => (
                  <TaskItem key={t._id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
                ))
              ) : (
                <div className="text-sm text-gray-500 text-center py-4">No pending tasks</div>
              )}
            </div>
          </div>

          {/* Weather Card */}
          <WeatherCard city="Delhi" />
        </div>

        {/* Central Illustration Area */}
        <div className="flex justify-center my-8">
          <div className="relative">
            {/* Character illustration placeholder */}
            <div className="w-64 h-64 bg-gradient-to-br from-yellow-200 to-orange-300 rounded-3xl flex items-center justify-center shadow-2xl">
              <div className="text-center">
                <div className="text-6xl mb-2">🤖</div>
                <div className="text-lg font-semibold text-orange-800">Hey Bobo</div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-green-400 rounded-full"></div>
          </div>
        </div>

        {/* Input Field */}
        <div className="flex items-center gap-3 card max-w-2xl mx-auto">
          <input 
            className="input flex-1" 
            placeholder="Hey Bobo, remind me to..." 
            value={newTaskText} 
            onChange={e => setNewTaskText(e.target.value)} 
            onKeyDown={e => e.key === 'Enter' && addTask()} 
          />
          <button 
            className="btn bg-blue-500 text-white hover:bg-blue-600" 
            onClick={addTask}
            disabled={!newTaskText.trim()}
          >
            <span className="text-xl">🎤</span>
          </button>
        </div>

        {/* Quick Buttons */}
        <QuickButtons />
      </div>
    </div>
  );
}
