/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Info } from 'lucide-react';

interface CalendarProps {
  selectedDate: string; // ISO String or YYYY-MM-DD
  onDateSelect: (dateStr: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateSelect }) => {
  // Let's establish today's date dynamically
  const today = new Date();
  
  // Earliest date is strictly 2 days after today's date
  const minDate = new Date();
  minDate.setDate(today.getDate() + 2);
  minDate.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    // Default to the first valid month (either today's month, or next if minDate is in next month)
    return new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Helper to get number of days in the month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Helper to get the first day of the week for the month
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentMonth(prev => {
      const prevDate = new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
      // Only allow navigating back if it doesn't precede today's month
      if (prevDate.getFullYear() < today.getFullYear() || 
          (prevDate.getFullYear() === today.getFullYear() && prevDate.getMonth() < today.getMonth())) {
        return prev;
      }
      return prevDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  // Build the days grid
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  const daysArray: (Date | null)[] = [];

  // Padding for the first week
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }

  // Populate actual days
  for (let d = 1; d <= daysInMonth; d++) {
    daysArray.push(new Date(year, month, d));
  }

  const formatDateString = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const isDateSelected = (date: Date): boolean => {
    if (!selectedDate) return false;
    return formatDateString(date) === selectedDate;
  };

  const isDateDisabled = (date: Date): boolean => {
    const dTime = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    return dTime < minDate.getTime();
  };

  const isSoonestDate = (date: Date): boolean => {
    return date.getFullYear() === minDate.getFullYear() &&
           date.getMonth() === minDate.getMonth() &&
           date.getDate() === minDate.getDate();
  };

  const readableDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-peach/40 shadow-sm overflow-hidden p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-serif text-lg font-bold text-brand-brown">
            {monthNames[month]} {year}
          </h4>
          <p className="text-xs text-brand-lightbrown">Select your delivery or pick-up date</p>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={handlePrevMonth}
            disabled={month === today.getMonth() && year === today.getFullYear()}
            className="p-1.5 rounded-lg border border-brand-peach/20 hover:bg-brand-cream/40 disabled:opacity-30 disabled:hover:bg-transparent text-brand-brown transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg border border-brand-peach/20 hover:bg-brand-cream/40 text-brand-brown transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {daysOfWeek.map(day => (
          <span key={day} className="text-xs font-semibold text-brand-lightbrown py-1">
            {day}
          </span>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {daysArray.map((date, idx) => {
          if (!date) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const disabled = isDateDisabled(date);
          const selected = isDateSelected(date);
          const soonest = isSoonestDate(date);

          return (
            <button
              key={`day-${date.getDate()}`}
              type="button"
              disabled={disabled}
              onClick={() => onDateSelect(formatDateString(date))}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-xl text-xs relative transition-all duration-200 cursor-pointer
                ${selected ? 'bg-brand-brown text-white font-bold scale-[1.03] shadow-md shadow-brand-brown/20' : ''}
                ${!selected && soonest && !disabled ? 'border-2 border-brand-gold bg-brand-gold/10 text-brand-brown font-semibold' : ''}
                ${!selected && !soonest && !disabled ? 'text-brand-brown hover:bg-brand-peach/20' : ''}
                ${disabled ? 'text-gray-300 line-through cursor-not-allowed bg-gray-50/50' : ''}
              `}
              title={disabled ? "Our chefs require a strict 48-hour prep notice to bake fresh." : ""}
            >
              <span>{date.getDate()}</span>
              {soonest && !disabled && !selected && (
                <span className="absolute bottom-1 text-[7px] text-brand-gold font-bold scale-90 uppercase">
                  Soonest
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Notice info banner */}
      <div className="mt-4 bg-brand-cream/50 rounded-xl p-3 border border-brand-peach/20 flex gap-2.5 items-start">
        <Info size={16} className="text-brand-gold shrink-0 mt-0.5" />
        <div className="text-xs text-brand-brown">
          <p className="font-semibold">Our 48-Hour Freshness Mandate</p>
          <p className="text-brand-lightbrown mt-0.5">
            Because we prepare every single brownie and cookie fresh from scratch, our system enforces a pre-order buffer. The soonest date you can select is <strong>{readableDate(formatDateString(minDate))}</strong> (2 days from today).
          </p>
        </div>
      </div>

      {selectedDate && (
        <div className="mt-4 pt-3 border-t border-brand-peach/20 flex justify-between items-center text-xs">
          <span className="text-brand-lightbrown">Selected Date:</span>
          <span className="font-semibold text-brand-brown bg-brand-peach/20 px-2.5 py-1 rounded-lg">
            {readableDate(selectedDate)}
          </span>
        </div>
      )}
    </div>
  );
};
