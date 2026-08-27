import React, { useState, useRef, useEffect, useId } from 'react';
import { Users } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface CustomSelectProps {
  id?: string;
  name?: string;
  label?: string;
  required?: boolean;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  name,
  label,
  required,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  error,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const generatedId = useId();
  const selectId = id || `select-${generatedId}`;
  const labelId = `${selectId}-label`;
  const listboxId = `${selectId}-listbox`;
  const errorId = `${selectId}-error`;

  const selectedOption = options.find((opt) => opt.value === value);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  // Sync highlighted index with current value when opened
  useEffect(() => {
    if (isOpen) {
      const idx = options.findIndex((opt) => opt.value === value && !opt.disabled);
      setHighlightedIndex(idx >= 0 ? idx : 0);
      
      if (listboxRef.current && idx >= 0) {
        const itemEl = listboxRef.current.children[idx] as HTMLElement;
        if (itemEl) {
          itemEl.scrollIntoView({ block: 'nearest' });
        }
      }
    }
  }, [isOpen, options, value]);

  const handleToggle = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handleSelectOption = (optValue: string, optDisabled?: boolean) => {
    if (optDisabled) return;
    onChange(optValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (e.key === 'ArrowDown' || e.key === 'Down') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setHighlightedIndex((prev) => {
          let next = prev + 1;
          while (next < options.length && options[next]?.disabled) {
            next++;
          }
          return next < options.length ? next : prev;
        });
      }
    } else if (e.key === 'ArrowUp' || e.key === 'Up') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setHighlightedIndex((prev) => {
          let next = prev - 1;
          while (next >= 0 && options[next]?.disabled) {
            next--;
          }
          return next >= 0 ? next : prev;
        });
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else if (highlightedIndex >= 0 && highlightedIndex < options.length) {
        const opt = options[highlightedIndex];
        if (opt && !opt.disabled) {
          handleSelectOption(opt.value, opt.disabled);
        }
      }
    } else if (e.key === 'Escape') {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    } else if (e.key === 'Tab') {
      if (isOpen) {
        setIsOpen(false);
      }
    }
  };

  return (
    <div className="w-full relative" ref={containerRef}>
      {label && (
        <label
          id={labelId}
          htmlFor={selectId}
          className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] mb-2 font-['Inter']"
        >
          <Users className="w-3.5 h-3.5 text-[#315B42]" />
          <span>{label}</span>
          {required && <span className="text-[#A63D3D] font-bold">*</span>}
        </label>
      )}

      {/* Trigger Button */}
      <button
        ref={triggerRef}
        id={selectId}
        type="button"
        name={name}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={label ? `${labelId} ${selectId}` : undefined}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={!!error}
        aria-controls={isOpen ? listboxId : undefined}
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] flex items-center justify-between transition-all duration-200 text-left outline-none cursor-pointer select-none shadow-sm ${
          error
            ? 'border-2 border-[#A63D3D] focus:ring-4 focus:ring-[#A63D3D]/15'
            : isOpen
            ? 'border border-[#315B42] ring-4 ring-[#315B42]/15'
            : 'border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15'
        } ${disabled ? 'opacity-60 cursor-not-allowed bg-[#F4E7D3]/40' : ''}`}
      >
        <span className={`truncate font-normal ${!selectedOption || selectedOption.value === '' ? 'text-[#8A948C]' : 'text-[#204531] font-medium'}`}>
          {selectedOption && selectedOption.value !== '' ? selectedOption.label : placeholder}
        </span>

        {/* Custom Chevron Icon */}
        <div className={`ml-2 text-[#244A35] transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-[#D6AD4B]' : ''}`}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {/* Custom Dropdown Listbox */}
      {isOpen && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-xl bg-[#FFFDF7] border border-[#D6AD4B]/70 shadow-[0_12px_32px_rgba(36,74,53,0.18)] py-1.5 font-['Inter'] text-[14px] sm:text-[15px] outline-none animate-fadeIn"
          style={{ animationDuration: '140ms' }}
        >
          {options.map((opt, index) => {
            const isSelected = opt.value === value && opt.value !== '';
            const isHighlighted = index === highlightedIndex;
            const isDisabled = !!opt.disabled;

            return (
              <li
                key={opt.value || `opt-${index}`}
                id={`${selectId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={isDisabled}
                onClick={() => handleSelectOption(opt.value, isDisabled)}
                onMouseEnter={() => !isDisabled && setHighlightedIndex(index)}
                className={`h-[46px] px-4 flex items-center justify-between cursor-pointer transition-colors duration-100 select-none ${
                  isDisabled
                    ? 'text-[#8A948C] cursor-not-allowed bg-transparent font-normal'
                    : isSelected
                    ? 'bg-[#244A35] text-[#F8F0E1] font-semibold'
                    : isHighlighted
                    ? 'bg-[#F4E7D3] text-[#204531]'
                    : 'bg-transparent text-[#204531]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#E7C66A]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Validation Error Message */}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-[#A63D3D] mt-1.5 font-['Inter'] font-medium flex items-center gap-1">
          <span>•</span> {error}
        </p>
      )}
    </div>
  );
};
