import { useMemo } from 'react';

export default function AnalyticsCard({ tasks, pending, completed, inProgress }) {
  const analytics = useMemo(() => {
    const total = tasks.length;
    const completionRate = total > 0 ? Math.round((completed.length / total) * 100) : 0;
    
    // Calculate productivity score
    const productivityScore = Math.min(100, Math.round(
      (completed.length * 2 + inProgress.length * 1.5 + pending.length * 0.5) / Math.max(total, 1) * 20
    ));

    // Get tasks by category
    const categoryStats = tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {});

    // Get tasks by priority
    const priorityStats = tasks.reduce((acc, task) => {
      acc[task.priority] = (acc[task.priority] || 0) + 1;
      return acc;
    }, {});

    return {
      total,
      completionRate,
      productivityScore,
      categoryStats,
      priorityStats
    };
  }, [tasks, pending, completed, inProgress]);

  const getProductivityColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getProductivityEmoji = (score) => {
    if (score >= 80) return '🚀';
    if (score >= 60) return '💪';
    if (score >= 40) return '📈';
    return '🔋';
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">📊</span>
        <h2 className="font-bold text-2xl text-white">Productivity Analytics</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Overall Stats */}
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">{analytics.total}</div>
          <div className="text-white/70 text-sm">Total Tasks</div>
        </div>

        <div className="text-center">
          <div className="text-4xl font-bold text-green-400 mb-2">{analytics.completionRate}%</div>
          <div className="text-white/70 text-sm">Completion Rate</div>
        </div>

        <div className="text-center">
          <div className={`text-4xl font-bold mb-2 ${getProductivityColor(analytics.productivityScore)}`}>
            {analytics.productivityScore}
          </div>
          <div className="text-white/70 text-sm">Productivity Score</div>
        </div>

        <div className="text-center">
          <div className="text-4xl mb-2">{getProductivityEmoji(analytics.productivityScore)}</div>
          <div className="text-white/70 text-sm">Status</div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="mt-8 space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/80">Task Completion</span>
            <span className="text-white font-bold">{analytics.completionRate}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${analytics.completionRate}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/80">Productivity Level</span>
            <span className="text-white font-bold">{analytics.productivityScore}/100</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-1000 ${
                analytics.productivityScore >= 80 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                analytics.productivityScore >= 60 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                analytics.productivityScore >= 40 ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                'bg-gradient-to-r from-red-400 to-red-600'
              }`}
              style={{ width: `${analytics.productivityScore}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      {Object.keys(analytics.categoryStats).length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-white mb-4">Tasks by Category</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(analytics.categoryStats).map(([category, count]) => (
              <div key={category} className="flex justify-between items-center p-3 bg-white/10 rounded-xl">
                <span className="text-white/80 capitalize">{category}</span>
                <span className="text-white font-bold">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Priority Breakdown */}
      {Object.keys(analytics.priorityStats).length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-white mb-4">Tasks by Priority</h3>
          <div className="space-y-2">
            {Object.entries(analytics.priorityStats).map(([priority, count]) => {
              const priorityColors = {
                urgent: 'text-red-400',
                high: 'text-orange-400',
                medium: 'text-yellow-400',
                low: 'text-green-400'
              };
              const priorityEmojis = {
                urgent: '🔴',
                high: '🟠',
                medium: '🟡',
                low: '🟢'
              };
              
              return (
                <div key={priority} className="flex justify-between items-center p-3 bg-white/10 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span>{priorityEmojis[priority]}</span>
                    <span className="text-white/80 capitalize">{priority}</span>
                  </div>
                  <span className={`font-bold ${priorityColors[priority]}`}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Motivational Message */}
      <div className="mt-8 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30">
        <div className="text-center">
          <div className="text-2xl mb-2">
            {analytics.productivityScore >= 80 ? '🎉' : 
             analytics.productivityScore >= 60 ? '💪' : 
             analytics.productivityScore >= 40 ? '📈' : '🔋'}
          </div>
          <p className="text-white font-semibold">
            {analytics.productivityScore >= 80 ? 'Amazing work! You\'re on fire! 🔥' :
             analytics.productivityScore >= 60 ? 'Great progress! Keep it up! 💪' :
             analytics.productivityScore >= 40 ? 'Good start! Let\'s boost that productivity! 📈' :
             'Ready to get productive? Let\'s start with one task! 🚀'}
          </p>
        </div>
      </div>
    </div>
  );
}
