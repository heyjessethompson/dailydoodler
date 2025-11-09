import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Upload } from 'lucide-react';

interface DoodleCardProps {
  day: number;
  date: Date;
  imageUrl?: string;
  studentName?: string;
  onUpload?: () => void;
}

export function DoodleCard({ day, date, imageUrl, studentName, onUpload }: DoodleCardProps) {
  const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
  const isToday = new Date().toDateString() === date.toDateString();
  
  return (
    <div className={`flex-shrink-0 w-72 rounded-lg border-2 overflow-hidden transition-all ${
      isToday ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
    }`}>
      <div className={`p-4 ${isToday ? 'bg-blue-500 text-white' : 'bg-gray-50'}`}>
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
      </div>
      
      <div className="relative group">
        {imageUrl ? (
          <>
            <ImageWithFallback
              src={imageUrl}
              alt={`Doodle for day ${day}`}
              className="w-full h-80 object-cover"
            />
            {studentName && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
                <p className="text-sm">by {studentName}</p>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-80 bg-gray-100 flex items-center justify-center">
            <button
              onClick={onUpload}
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Upload className="w-8 h-8" />
              <span className="text-sm">Upload doodle</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
