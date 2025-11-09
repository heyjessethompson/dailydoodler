import { DoodleImage } from './DoodleImage';
import { Calendar, Plus } from 'lucide-react';

interface Doodle {
  id: string;
  imageUrl: string;
  title?: string;
}

interface DayColumnProps {
  day: number;
  date: Date;
  doodles: Doodle[];
  onAddDoodle: () => void;
  onRemoveDoodle: (doodleId: string) => void;
}

export function DayColumn({ day, date, doodles, onAddDoodle, onRemoveDoodle }: DayColumnProps) {
  const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
  const isToday = new Date().toDateString() === date.toDateString();
  
  return (
    <div className="flex-shrink-0 w-72">
      {/* Day Header */}
      <div className={`sticky top-0 z-10 rounded-t-lg p-4 mb-4 ${
        isToday ? 'bg-blue-500 text-white shadow-lg' : 'bg-white border-2 border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="opacity-80">{dayOfWeek}</span>
            </div>
            <div className="mt-1">Day {day}</div>
          </div>
          <div>{date.getDate()}</div>
        </div>
        {doodles.length > 0 && (
          <div className={`mt-2 text-sm ${isToday ? 'opacity-90' : 'text-gray-600'}`}>
            {doodles.length} {doodles.length === 1 ? 'doodle' : 'doodles'}
          </div>
        )}
      </div>
      
      {/* Doodles Stack */}
      <div className="flex flex-col gap-4">
        {doodles.map((doodle) => (
          <DoodleImage
            key={doodle.id}
            imageUrl={doodle.imageUrl}
            title={doodle.title}
            onRemove={() => onRemoveDoodle(doodle.id)}
          />
        ))}
        
        {/* Add Doodle Button */}
        <button
          onClick={onAddDoodle}
          className="w-full h-32 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-blue-500"
        >
          <Plus className="w-6 h-6" />
          <span className="text-sm">Add Doodle</span>
        </button>
      </div>
    </div>
  );
}
