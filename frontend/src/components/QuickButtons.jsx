const items = [
  { 
    label: 'Grooming', 
    key: 'grooming', 
    icon: '🧴', 
    bgColor: 'bg-blue-500',
    hoverColor: 'hover:bg-blue-600'
  },
  { 
    label: 'Health', 
    key: 'health', 
    icon: '❤️', 
    bgColor: 'bg-orange-500',
    hoverColor: 'hover:bg-orange-600'
  },
  { 
    label: 'Fitness', 
    key: 'fitness', 
    icon: '🏃', 
    bgColor: 'bg-yellow-500',
    hoverColor: 'hover:bg-yellow-600'
  },
  { 
    label: 'Tutoring', 
    key: 'tutoring', 
    icon: '📚', 
    bgColor: 'bg-green-500',
    hoverColor: 'hover:bg-green-600'
  }
];

export default function QuickButtons() {
  const handleClick = (key) => {
    console.log('Quick button clicked:', key);
    // You can add specific functionality for each button here
    switch(key) {
      case 'grooming':
        console.log('Opening grooming assistant...');
        break;
      case 'health':
        console.log('Opening health tracker...');
        break;
      case 'fitness':
        console.log('Opening fitness tracker...');
        break;
      case 'tutoring':
        console.log('Opening tutoring assistant...');
        break;
      default:
        console.log('Unknown button clicked');
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
      {items.map(item => (
        <button 
          key={item.key} 
          className={`quick-btn ${item.bgColor} ${item.hoverColor}`}
          onClick={() => handleClick(item.key)}
        >
          <div className="text-2xl mb-2">{item.icon}</div>
          <div className="text-sm font-semibold">{item.label}</div>
        </button>
      ))}
    </div>
  );
}
