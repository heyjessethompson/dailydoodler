import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

interface DoodleImageProps {
  imageUrl: string;
  title?: string;
  onRemove?: () => void;
}

export function DoodleImage({ imageUrl, title, onRemove }: DoodleImageProps) {
  return (
    <div className="relative group rounded-lg overflow-hidden border-2 border-gray-200 hover:border-gray-300 transition-all">
      <ImageWithFallback
        src={imageUrl}
        alt={title || 'Doodle'}
        className="w-full h-64 object-cover"
      />
      {title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
          <p className="text-sm">{title}</p>
        </div>
      )}
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
          aria-label="Remove doodle"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
