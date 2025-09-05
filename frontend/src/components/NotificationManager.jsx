import { useState, useEffect } from 'react';

export default function NotificationManager() {
  const [permission, setPermission] = useState('default');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if notifications are supported
    if ('Notification' in window) {
      setIsSupported(true);
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!isSupported) return;

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === 'granted') {
        // Show welcome notification
        new Notification('Hey Bobo', {
          body: 'Welcome! You\'ll now receive task reminders and updates.',
          icon: '/icon-192x192.png',
          badge: '/icon-192x192.png'
        });
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const showTestNotification = () => {
    if (permission === 'granted') {
      new Notification('Hey Bobo - Test Notification', {
        body: 'This is a test notification to make sure everything is working!',
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        tag: 'test-notification'
      });
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {permission === 'default' && (
        <div className="card max-w-sm bg-blue-500/20 border-blue-500/50">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🔔</span>
            <h3 className="font-bold text-white">Enable Notifications</h3>
          </div>
          <p className="text-white/80 text-sm mb-4">
            Get reminded about your tasks and stay productive with Hey Bobo!
          </p>
          <button 
            onClick={requestPermission}
            className="btn bg-blue-500/80 text-white hover:bg-blue-600/80 w-full"
          >
            Enable Notifications
          </button>
        </div>
      )}

      {permission === 'denied' && (
        <div className="card max-w-sm bg-red-500/20 border-red-500/50">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🔕</span>
            <h3 className="font-bold text-white">Notifications Blocked</h3>
          </div>
          <p className="text-white/80 text-sm mb-4">
            Notifications are blocked. You can enable them in your browser settings.
          </p>
          <button 
            onClick={() => window.open('chrome://settings/content/notifications', '_blank')}
            className="btn bg-red-500/80 text-white hover:bg-red-600/80 w-full"
          >
            Open Settings
          </button>
        </div>
      )}

      {permission === 'granted' && (
        <div className="card max-w-sm bg-green-500/20 border-green-500/50">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">✅</span>
            <h3 className="font-bold text-white">Notifications Enabled</h3>
          </div>
          <p className="text-white/80 text-sm mb-4">
            You'll receive task reminders and productivity updates!
          </p>
          <button 
            onClick={showTestNotification}
            className="btn bg-green-500/80 text-white hover:bg-green-600/80 w-full"
          >
            Test Notification
          </button>
        </div>
      )}
    </div>
  );
}

// Utility function to send notifications
export const sendNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const defaultOptions = {
      icon: '/icon-192x192.png',
      badge: '/icon-192x192.png',
      ...options
    };
    
    new Notification(title, defaultOptions);
  }
};

// Utility function to schedule notifications
export const scheduleNotification = (title, delay, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    setTimeout(() => {
      sendNotification(title, options);
    }, delay);
  }
};
