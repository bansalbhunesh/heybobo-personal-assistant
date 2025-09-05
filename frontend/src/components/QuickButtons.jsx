import { useState } from 'react';

const items = [
  { 
    label: 'Grooming', 
    key: 'grooming', 
    icon: '🧴', 
    gradient: 'from-blue-500 to-blue-600',
    tasks: [
      'Morning skincare routine',
      'Brush teeth and floss',
      'Shower and get ready',
      'Organize personal space',
      'Update wardrobe'
    ]
  },
  { 
    label: 'Health', 
    key: 'health', 
    icon: '❤️', 
    gradient: 'from-red-500 to-red-600',
    tasks: [
      'Drink 8 glasses of water',
      'Take vitamins',
      'Check blood pressure',
      'Meditation session',
      'Get 8 hours of sleep'
    ]
  },
  { 
    label: 'Fitness', 
    key: 'fitness', 
    icon: '🏃', 
    gradient: 'from-green-500 to-green-600',
    tasks: [
      'Morning workout',
      'Take a walk',
      'Stretching routine',
      'Cardio session',
      'Strength training'
    ]
  },
  { 
    label: 'Learning', 
    key: 'tutoring', 
    icon: '📚', 
    gradient: 'from-purple-500 to-purple-600',
    tasks: [
      'Read for 30 minutes',
      'Practice new skill',
      'Watch educational video',
      'Complete online course',
      'Review notes'
    ]
  }
];

export default function QuickButtons({ onAddTask }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showTasks, setShowTasks] = useState(false);

  const handleClick = (item) => {
    if (selectedCategory === item.key) {
      setShowTasks(!showTasks);
    } else {
      setSelectedCategory(item.key);
      setShowTasks(true);
    }
  };

  const handleTaskSelect = (taskText, category) => {
    const taskData = {
      title: taskText,
      dueDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      status: 'pending',
      priority: 'medium',
      category: category
    };
    onAddTask(taskData);
    setShowTasks(false);
    setSelectedCategory(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Quick Actions</h3>
        <p className="text-white/70">Choose a category to get personalized task suggestions</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {items.map(item => (
          <button 
            key={item.key} 
            className={`quick-btn bg-gradient-to-br ${item.gradient} ${
              selectedCategory === item.key ? 'ring-4 ring-white/50' : ''
            }`}
            onClick={() => handleClick(item)}
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <div className="text-sm font-bold">{item.label}</div>
          </button>
        ))}
      </div>

      {/* Task Suggestions */}
      {showTasks && selectedCategory && (
        <div className="card max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-bold text-white">
              {items.find(item => item.key === selectedCategory)?.label} Tasks
            </h4>
            <button 
              onClick={() => setShowTasks(false)}
              className="text-white/70 hover:text-white text-xl"
            >
              ✕
            </button>
          </div>
          
          <div className="grid gap-3">
            {items.find(item => item.key === selectedCategory)?.tasks.map((task, index) => (
              <button
                key={index}
                onClick={() => handleTaskSelect(task, selectedCategory)}
                className="p-4 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{task}</span>
                  <span className="text-white/60 text-lg">+</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 bg-blue-500/20 rounded-xl border border-blue-500/30">
            <p className="text-blue-200 text-sm text-center">
              💡 Click any task to add it to your list instantly!
            </p>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(item => (
          <div key={item.key} className="text-center">
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="text-white/80 text-sm">{item.label}</div>
            <div className="text-white/60 text-xs">{item.tasks.length} suggestions</div>
          </div>
        ))}
      </div>
    </div>
  );
}
