import { useState, useMemo } from 'react';

export default function SmartSuggestions({ tasks, onAddTask }) {
  const [showSuggestions, setShowSuggestions] = useState(true);

  const suggestions = useMemo(() => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay(); // 0 = Sunday, 6 = Saturday
    
    // Time-based suggestions
    const timeBasedSuggestions = [];
    if (currentHour >= 6 && currentHour < 9) {
      timeBasedSuggestions.push(
        { text: 'Morning workout', category: 'fitness', priority: 'medium' },
        { text: 'Review today\'s schedule', category: 'personal', priority: 'high' },
        { text: 'Check emails', category: 'work', priority: 'medium' }
      );
    } else if (currentHour >= 9 && currentHour < 12) {
      timeBasedSuggestions.push(
        { text: 'Focus on important tasks', category: 'work', priority: 'high' },
        { text: 'Take a short break', category: 'health', priority: 'medium' },
        { text: 'Drink water', category: 'health', priority: 'low' }
      );
    } else if (currentHour >= 12 && currentHour < 14) {
      timeBasedSuggestions.push(
        { text: 'Have lunch', category: 'health', priority: 'high' },
        { text: 'Quick walk outside', category: 'fitness', priority: 'medium' },
        { text: 'Review morning progress', category: 'personal', priority: 'low' }
      );
    } else if (currentHour >= 14 && currentHour < 17) {
      timeBasedSuggestions.push(
        { text: 'Afternoon productivity session', category: 'work', priority: 'high' },
        { text: 'Stretch and move', category: 'fitness', priority: 'medium' },
        { text: 'Plan evening activities', category: 'personal', priority: 'low' }
      );
    } else if (currentHour >= 17 && currentHour < 20) {
      timeBasedSuggestions.push(
        { text: 'Wrap up work tasks', category: 'work', priority: 'medium' },
        { text: 'Evening exercise', category: 'fitness', priority: 'medium' },
        { text: 'Prepare for tomorrow', category: 'personal', priority: 'high' }
      );
    } else {
      timeBasedSuggestions.push(
        { text: 'Relax and unwind', category: 'health', priority: 'medium' },
        { text: 'Read or learn something new', category: 'tutoring', priority: 'low' },
        { text: 'Prepare for tomorrow', category: 'personal', priority: 'high' }
      );
    }

    // Day-based suggestions
    const dayBasedSuggestions = [];
    if (currentDay === 1) { // Monday
      dayBasedSuggestions.push(
        { text: 'Plan the week ahead', category: 'personal', priority: 'high' },
        { text: 'Set weekly goals', category: 'personal', priority: 'high' }
      );
    } else if (currentDay === 5) { // Friday
      dayBasedSuggestions.push(
        { text: 'Review week\'s accomplishments', category: 'personal', priority: 'medium' },
        { text: 'Plan weekend activities', category: 'personal', priority: 'low' }
      );
    } else if (currentDay === 0 || currentDay === 6) { // Weekend
      dayBasedSuggestions.push(
        { text: 'Self-care time', category: 'health', priority: 'high' },
        { text: 'Hobby or creative activity', category: 'personal', priority: 'medium' },
        { text: 'Connect with friends/family', category: 'personal', priority: 'medium' }
      );
    }

    // Task-based suggestions (based on existing tasks)
    const taskBasedSuggestions = [];
    const taskCategories = tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {});

    // Suggest tasks for underrepresented categories
    if (!taskCategories.health || taskCategories.health < 2) {
      taskBasedSuggestions.push(
        { text: 'Drink 8 glasses of water today', category: 'health', priority: 'medium' },
        { text: 'Take a 10-minute break', category: 'health', priority: 'low' }
      );
    }
    if (!taskCategories.fitness || taskCategories.fitness < 1) {
      taskBasedSuggestions.push(
        { text: 'Do 10 minutes of stretching', category: 'fitness', priority: 'medium' },
        { text: 'Take the stairs instead of elevator', category: 'fitness', priority: 'low' }
      );
    }
    if (!taskCategories.grooming || taskCategories.grooming < 1) {
      taskBasedSuggestions.push(
        { text: 'Skincare routine', category: 'grooming', priority: 'low' },
        { text: 'Organize personal space', category: 'grooming', priority: 'medium' }
      );
    }

    // Combine and deduplicate suggestions
    const allSuggestions = [...timeBasedSuggestions, ...dayBasedSuggestions, ...taskBasedSuggestions];
    const uniqueSuggestions = allSuggestions.filter((suggestion, index, self) => 
      index === self.findIndex(s => s.text === suggestion.text)
    );

    return uniqueSuggestions.slice(0, 6); // Limit to 6 suggestions
  }, [tasks]);

  const handleSuggestionClick = (suggestion) => {
    const taskData = {
      title: suggestion.text,
      dueDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
      status: 'pending',
      priority: suggestion.priority,
      category: suggestion.category
    };
    onAddTask(taskData);
  };

  if (!showSuggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💡</span>
          <h2 className="font-bold text-2xl text-white">Smart Suggestions</h2>
        </div>
        <button 
          onClick={() => setShowSuggestions(false)}
          className="text-white/70 hover:text-white text-xl"
        >
          ✕
        </button>
      </div>

      <div className="mb-4">
        <p className="text-white/80 text-sm">
          Based on the time of day and your current tasks, here are some suggestions to boost your productivity:
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suggestions.map((suggestion, index) => {
          const categoryEmojis = {
            personal: '👤',
            work: '💼',
            health: '❤️',
            fitness: '🏃',
            grooming: '🧴',
            tutoring: '📚',
            other: '📝'
          };

          const priorityColors = {
            urgent: 'border-red-500/50 bg-red-500/10',
            high: 'border-orange-500/50 bg-orange-500/10',
            medium: 'border-yellow-500/50 bg-yellow-500/10',
            low: 'border-green-500/50 bg-green-500/10'
          };

          return (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`p-4 rounded-2xl border-2 transition-all duration-300 hover:scale-105 text-left ${priorityColors[suggestion.priority]}`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{categoryEmojis[suggestion.category]}</span>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm mb-1">{suggestion.text}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/60 capitalize">{suggestion.category}</span>
                    <span className="text-xs text-white/60">•</span>
                    <span className="text-xs text-white/60 capitalize">{suggestion.priority} priority</span>
                  </div>
                </div>
                <span className="text-white/60 text-lg">+</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-500/20 rounded-2xl border border-blue-500/30">
        <div className="flex items-center gap-2">
          <span className="text-blue-300">🤖</span>
          <p className="text-blue-200 text-sm">
            <strong>AI Tip:</strong> These suggestions are personalized based on your current tasks, time of day, and productivity patterns. Click any suggestion to add it as a task!
          </p>
        </div>
      </div>
    </div>
  );
}
