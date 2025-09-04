export default function TaskItem({ task, onToggle, onDelete }) {
  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getBulletColor = (index) => {
    const colors = ['bg-yellow-400', 'bg-yellow-400', 'bg-blue-400'];
    return colors[index % colors.length];
  };

  return (
    <div className="task-item">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${getBulletColor(0)}`}></div>
        <div className="flex-1">
          <div className="font-semibold text-gray-700">{task.title}</div>
          <div className="text-xs text-gray-500">{formatTime(task.time)}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button 
          className={`btn text-xs px-3 py-1 ${
            task.status === 'Completed' 
              ? 'bg-green-100 text-green-700' 
              : 'bg-yellow-100 text-yellow-700'
          }`}
          onClick={() => onToggle(task)}
        >
          {task.status}
        </button>
        <button 
          className="btn bg-red-100 text-red-600 text-xs px-3 py-1 hover:bg-red-200" 
          onClick={() => onDelete(task._id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
