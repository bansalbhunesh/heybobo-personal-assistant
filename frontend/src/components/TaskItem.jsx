import { useState } from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (time) => {
    return new Date(time).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatStatus = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
  };

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: 'border-red-500/50 bg-red-500/10 text-red-300',
      high: 'border-orange-500/50 bg-orange-500/10 text-orange-300',
      medium: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-300',
      low: 'border-green-500/50 bg-green-500/10 text-green-300'
    };
    return colors[priority] || colors.medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-300',
      'in-progress': 'border-blue-500/50 bg-blue-500/10 text-blue-300',
      completed: 'border-green-500/50 bg-green-500/10 text-green-300',
      cancelled: 'border-gray-500/50 bg-gray-500/10 text-gray-300'
    };
    return colors[status] || colors.pending;
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      personal: '👤',
      work: '💼',
      health: '❤️',
      fitness: '🏃',
      grooming: '🧴',
      tutoring: '📚',
      other: '📝'
    };
    return emojis[category] || emojis.other;
  };

  const getPriorityEmoji = (priority) => {
    const emojis = {
      urgent: '🔴',
      high: '🟠',
      medium: '🟡',
      low: '🟢'
    };
    return emojis[priority] || emojis.medium;
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div className={`task-item ${isOverdue ? 'border-red-500/50 bg-red-500/10' : ''}`}>
      <div className="flex items-center gap-4">
        {/* Priority Indicator */}
        <div className="flex flex-col items-center">
          <span className="text-lg">{getPriorityEmoji(task.priority)}</span>
          <span className="text-xs text-white/60">{task.priority}</span>
        </div>

        {/* Task Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{getCategoryEmoji(task.category)}</span>
            <div className={`font-semibold text-white ${task.status === 'completed' ? 'line-through opacity-70' : ''}`}>
              {task.title}
            </div>
            {isOverdue && (
              <span className="text-red-400 text-xs font-bold">OVERDUE</span>
            )}
          </div>
          
          <div className="flex items-center gap-4 text-xs text-white/60">
            <span>📅 {formatDate(task.dueDate)}</span>
            <span>🕐 {formatTime(task.dueDate)}</span>
            {task.estimatedDuration && (
              <span>⏱️ {task.estimatedDuration}min</span>
            )}
          </div>

          {/* Task Description */}
          {task.description && (
            <div className="mt-2 text-sm text-white/80">
              {task.description}
            </div>
          )}

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.map((tag, index) => (
                <span key={index} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/70">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Status Badge */}
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
            {formatStatus(task.status)}
          </span>

          {/* Toggle Button */}
          <button 
            className={`btn text-white hover:bg-white/20 ${
              task.status === 'completed' ? 'bg-green-500/20' : 'bg-blue-500/20'
            }`}
            onClick={() => onToggle(task)}
            title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
          >
            {task.status === 'completed' ? '↩️' : '✅'}
          </button>

          {/* Expand Button */}
          <button 
            className="btn text-white hover:bg-white/20"
            onClick={() => setIsExpanded(!isExpanded)}
            title="More details"
          >
            {isExpanded ? '📖' : '📄'}
          </button>

          {/* Delete Button */}
          <button 
            className="btn bg-red-500/20 text-red-300 hover:bg-red-500/30" 
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-white font-semibold mb-2">Task Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Category:</span>
                  <span className="text-white">{task.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Priority:</span>
                  <span className="text-white">{task.priority}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Created:</span>
                  <span className="text-white">{formatDate(task.createdAt)}</span>
                </div>
                {task.completedAt && (
                  <div className="flex justify-between">
                    <span className="text-white/70">Completed:</span>
                    <span className="text-white">{formatDate(task.completedAt)}</span>
                  </div>
                )}
              </div>
            </div>
            
            {task.notes && task.notes.length > 0 && (
              <div>
                <h4 className="text-white font-semibold mb-2">Notes</h4>
                <div className="space-y-2">
                  {task.notes.map((note, index) => (
                    <div key={index} className="p-2 bg-white/10 rounded text-sm text-white/80">
                      {note.content}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
