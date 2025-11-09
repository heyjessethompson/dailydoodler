import { useState, useEffect } from 'react';
import { DayColumn } from './components/DayColumn';
import { AuthModal } from './components/AuthModal';
import { ChevronLeft, ChevronRight, LogIn, LogOut } from 'lucide-react';
import * as api from './utils/api';

interface Doodle {
  id: string;
  imageUrl: string;
  title?: string;
}

interface DayDoodles {
  [day: number]: Doodle[];
}

interface MonthData {
  [monthKey: string]: DayDoodles;
}

// Project date range: November 10, 2025 to May 31, 2026
const PROJECT_START_DATE = new Date(2025, 10, 10); // November 10, 2025
const PROJECT_END_DATE = new Date(2026, 4, 31); // May 31, 2026

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 10, 1)); // November 2025
  const [allDoodles, setAllDoodles] = useState<MonthData>({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Get month key for storage (e.g., "2025-11" for November 2025)
  const getMonthKey = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  };
  
  const currentMonthKey = getMonthKey(currentMonth);
  const doodlesByDay = allDoodles[currentMonthKey] || {};
  
  // Check if user is authenticated on mount
  useEffect(() => {
    const token = api.getAuthToken();
    setIsAuthenticated(!!token);
  }, []);
  
  // Load doodles for current month
  useEffect(() => {
    const loadDoodles = async () => {
      setLoading(true);
      try {
        const result = await api.getDoodlesForMonth(currentMonthKey);
        setAllDoodles(prev => ({
          ...prev,
          [currentMonthKey]: result.doodlesByDay || {},
        }));
      } catch (error) {
        console.error('Failed to load doodles:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadDoodles();
  }, [currentMonthKey]);
  
  // Get days in the current month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysCount = new Date(year, month + 1, 0).getDate();
    
    // Special case: November 2025 starts on the 10th
    const isNovember2025 = year === 2025 && month === 10; // month 10 = November
    const startDay = isNovember2025 ? 10 : 1;
    
    const numDays = daysCount - startDay + 1;
    
    return Array.from({ length: numDays }, (_, i) => ({
      day: startDay + i,
      date: new Date(year, month, startDay + i),
    }));
  };
  
  const days = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  const scrollContainer = (direction: 'left' | 'right') => {
    const container = document.getElementById('doodle-container');
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };
  
  const handleAddDoodle = async (day: number) => {
    // Check if authenticated
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    // Create a hidden file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = async (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      
      if (file) {
        // Convert the file to a data URL
        const reader = new FileReader();
        reader.onload = async (event) => {
          const imageData = event.target?.result as string;
          
          // Prompt for optional title
          const title = prompt('Enter doodle title (optional):');
          
          try {
            const result = await api.addDoodle(currentMonthKey, day, title || undefined, imageData);
            
            // Update local state with new doodle
            setAllDoodles(prev => ({
              ...prev,
              [currentMonthKey]: {
                ...(prev[currentMonthKey] || {}),
                [day]: [...((prev[currentMonthKey]?.[day]) || []), result.doodle],
              },
            }));
          } catch (error: any) {
            alert('Failed to add doodle: ' + error.message);
            console.error('Failed to add doodle:', error);
          }
        };
        
        reader.readAsDataURL(file);
      }
    };
    
    // Trigger the file input
    input.click();
  };
  
  const handleRemoveDoodle = async (day: number, doodleId: string) => {
    // Check if authenticated
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    try {
      await api.deleteDoodle(doodleId);
      
      // Update local state
      setAllDoodles(prev => ({
        ...prev,
        [currentMonthKey]: {
          ...(prev[currentMonthKey] || {}),
          [day]: ((prev[currentMonthKey]?.[day]) || []).filter(d => d.id !== doodleId),
        },
      }));
    } catch (error: any) {
      alert('Failed to delete doodle: ' + error.message);
      console.error('Failed to delete doodle:', error);
    }
  };
  
  const handleLogin = () => {
    setShowAuthModal(true);
  };
  
  const handleLogout = () => {
    api.signOut();
    setIsAuthenticated(false);
  };
  
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };
  
  // Month navigation
  const canNavigatePrevious = () => {
    // Can't go before November 2025
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    const startMonth = new Date(2025, 10, 1); // November 2025
    return prevMonth >= startMonth;
  };
  
  const canNavigateNext = () => {
    // Can't go beyond May 2026
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    const endMonth = new Date(2026, 4, 1); // May 2026
    return nextMonth <= endMonth;
  };
  
  const handlePreviousMonth = () => {
    if (canNavigatePrevious()) {
      setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    }
  };
  
  const handleNextMonth = () => {
    if (canNavigateNext()) {
      setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    }
  };
  
  // Calculate total doodles
  const totalDoodles = Object.values(doodlesByDay).reduce(
    (sum, doodles) => sum + doodles.length,
    0
  );
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1>Daily Doodle Tracker</h1>
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Editor Login
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handlePreviousMonth}
              disabled={!canNavigatePrevious()}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <p className="text-gray-600">{monthName}</p>
            <button
              onClick={handleNextMonth}
              disabled={!canNavigateNext()}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          {!isAuthenticated && (
            <p className="text-sm text-gray-500 mt-2">
              Viewing mode - Login to add or delete doodles
            </p>
          )}
        </div>
        
        {/* Scroll Controls */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => scrollContainer('left')}
            className="p-2 rounded-full bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 h-1 bg-gray-200 rounded-full">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all" 
              style={{ width: `${(Object.keys(doodlesByDay).length / days.length) * 100}%` }} 
            />
          </div>
          <button
            onClick={() => scrollContainer('right')}
            className="p-2 rounded-full bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Horizontal Scrolling Day Columns */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading doodles...
          </div>
        ) : (
          <div
            id="doodle-container"
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth"
            style={{ scrollbarWidth: 'thin' }}
          >
            {days.map(({ day, date }) => (
              <DayColumn
                key={day}
                day={day}
                date={date}
                doodles={doodlesByDay[day] || []}
                onAddDoodle={() => handleAddDoodle(day)}
                onRemoveDoodle={(doodleId) => handleRemoveDoodle(day, doodleId)}
              />
            ))}
          </div>
        )}
        
        {/* Stats Footer */}
        <div className="mt-8 flex gap-6 justify-center">
          <div className="text-center">
            <div className="text-gray-600">Total Days</div>
            <div>{days.length}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-600">Days with Doodles</div>
            <div>{Object.keys(doodlesByDay).length}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-600">Total Doodles</div>
            <div>{totalDoodles}</div>
          </div>
        </div>
      </div>
      
      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}
