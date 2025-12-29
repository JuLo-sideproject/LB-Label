import { cn } from '@/lib/utils';

interface SingleLabelProps {
  apartmentNumber: string;
  residentNames: string[];
  className?: string;
}

export default function SingleLabel({
  apartmentNumber,
  residentNames,
  className,
}: SingleLabelProps) {
  // Adaptive font size (reasonable range: 10-13px)
  const getNamesFontSize = () => {
    if (residentNames.length === 1) return 'text-[13px]'; // Comfortable
    if (residentNames.length === 2) return 'text-[12px]'; // Slightly smaller
    if (residentNames.length === 3) return 'text-[11px]'; // Standard
    return 'text-[10px]'; // Compact for 4 names
  };

  return (
    <div
      className={cn(
        'border border-black dark:border-gray-300 bg-white dark:bg-gray-900',
        className
      )}
      style={{
        width: '99mm',
        height: '24mm',
      }}
    >
      {/* Horizontal layout: names left, apartment right */}
      <div className="h-full flex flex-row items-center gap-2 px-[7px] py-[4px]">
        {/* Left side - Resident names (takes available space) */}
        <div className="flex-1 min-w-0">
          {residentNames.length > 0 ? (
            <div className={cn(
              'font-bold text-black dark:text-white leading-[1.35] tracking-tight',
              getNamesFontSize()
            )}>
              {residentNames.map((name, index) => (
                <div key={index} className="break-words">
                  {name}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-400 dark:text-gray-600 italic">
              Aucun résident
            </div>
          )}
        </div>

        {/* Right side - Apartment number (fixed width) */}
        <div className="flex-shrink-0 text-right min-w-[40px]">
          <div className="font-bold text-black dark:text-white text-[11px] tracking-tight">
            {apartmentNumber || '___'}
          </div>
        </div>
      </div>
    </div>
  );
}
