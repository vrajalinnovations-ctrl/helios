import React, { useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, Search, Upload, Plus, Minus } from 'lucide-react';

const palette = {
  indigo: {
    ring: 'focus:ring-indigo-500/30',
    border: 'border-indigo-500/30',
    text: 'text-indigo-700 dark:text-indigo-400',
    soft: 'bg-indigo-500/10',
    focus: 'focus:border-indigo-500',
    caret: 'caret-indigo-500',
  },
  primary: {
    ring: 'focus:ring-primary/30',
    border: 'border-zinc-950/10 dark:border-white/10',
    text: 'text-primary',
    soft: 'bg-primary/10',
    focus: 'focus:border-primary/60',
    caret: 'caret-primary',
  },
  slate: {
    ring: 'focus:ring-zinc-900/20 dark:focus:ring-white/20',
    border: 'border-zinc-950/10 dark:border-white/10',
    text: 'text-zinc-700 dark:text-zinc-300',
    soft: 'bg-zinc-100 dark:bg-zinc-800',
    focus: 'focus:border-zinc-900/30 dark:focus:border-white/25',
    caret: 'caret-zinc-900 dark:caret-zinc-100',
  },
  emerald: {
    ring: 'focus:ring-emerald-500/30',
    border: 'border-emerald-500/30',
    text: 'text-emerald-700 dark:text-emerald-400',
    soft: 'bg-emerald-500/10',
    focus: 'focus:border-emerald-500',
    caret: 'caret-emerald-500',
  },
  rose: {
    ring: 'focus:ring-red-500/30',
    border: 'border-red-500/30',
    text: 'text-red-600 dark:text-red-400',
    soft: 'bg-red-500/10',
    focus: 'focus:border-red-500',
    caret: 'caret-red-500',
  },
};

const sizeMap = {
  sm: { input: 'h-9 text-sm', padding: 'px-3', radius: 'rounded-md', icon: 'text-base', gap: 'gap-2', textarea: 'text-sm', addon: 'px-3' },
  md: { input: 'h-10 text-sm', padding: 'px-3.5', radius: 'rounded-lg', icon: 'text-base', gap: 'gap-2', textarea: 'text-sm', addon: 'px-3.5' },
  lg: { input: 'h-12 text-base', padding: 'px-4', radius: 'rounded-lg', icon: 'text-lg', gap: 'gap-3', textarea: 'text-base', addon: 'px-4' },
};

const Input = ({
  id,
  type = 'text',
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  size = 'md',
  variant = 'outline',
  color = 'primary',
  required = false,
  disabled = false,
  readOnly = false,
  error,
  success = false,
  helper,
  options = [],
  rows = 3,
  min,
  max,
  step,
  clearable = false,
  showCount = false,
  maxLength,
  leadingIcon,
  trailingIcon,
  addonStart,
  addonEnd,
  inputClassName = '',
  className = '',
  iconInside = true,
  floating = false,
  noBorder = false,
  fullWidth,
  ...rest
}) => {
  const pal = palette[color] || palette.slate;
  const sz = sizeMap[size] || sizeMap.md;
  const [showPw, setShowPw] = useState(false);
  const [fileName, setFileName] = useState('');
  const inputRef = useRef(null);

  const isInvalid = !!error;

  const baseField = useMemo(() => {
    const ring = pal.ring;
    const caret = pal.caret;
    const bg =
      variant === 'soft'
        ? `${pal.soft} border-transparent`
        : variant === 'ghost'
          ? 'bg-transparent border-transparent'
          : 'bg-zinc-50 dark:bg-zinc-800';
    const underline =
      variant === 'underline'
        ? 'border-0 border-b border-zinc-950/15 dark:border-white/15 focus:border-current focus:ring-0 rounded-none bg-transparent'
        : '';
    const outline =
      variant === 'outline' || variant === 'soft' || variant === 'ghost'
        ? noBorder
          ? ''
          : `border ${pal.border}`
        : '';
    const round = variant === 'underline' ? '' : sz.radius;
    const padX = sz.padding;
    const height = type === 'textarea' ? '' : sz.input;
    const state = isInvalid
      ? 'border-red-500 focus:ring-red-500/30 focus:border-red-500'
      : success
        ? 'border-emerald-500 focus:ring-emerald-500/30 focus:border-emerald-500'
        : pal.focus;
    return `block w-full ${height} ${padX} ${round} ${bg} ${outline} ${underline} ${ring} ${state} ${caret} text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 transition-colors duration-150 ease-out focus:outline-none`;
  }, [variant, pal, sz, type, isInvalid, success, noBorder]);

  const wrapBase = `flex items-stretch ${sz.gap} ${sz.radius} ${variant === 'underline' ? 'pb-1' : ''}`;
  const addonCls = `inline-flex items-center ${sz.addon} ${sz.radius} bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-950/10 dark:border-white/10 text-sm`;

  const leading = leadingIcon ? <span className={`shrink-0 self-center ${sz.icon} text-zinc-500 dark:text-zinc-400`}>{leadingIcon}</span> : null;
  const trailing = trailingIcon ? <span className={`shrink-0 self-center ${sz.icon} text-zinc-500 dark:text-zinc-400`}>{trailingIcon}</span> : null;

  const padLeftClass = iconInside && leadingIcon ? (size === 'sm' ? 'ps-9' : size === 'lg' ? 'ps-11' : 'ps-10') : '';
  const padRightClassBase = (szName) => (szName === 'sm' ? 'pe-9' : szName === 'lg' ? 'pe-11' : 'pe-10');
  const padRightForTrailing = iconInside && trailingIcon ? padRightClassBase(size) : '';

  const renderControl = () => {
    if (type === 'textarea') {
      return (
        <div className="relative w-full">
          <textarea
            id={id}
            ref={inputRef}
            className={`${baseField} ${sz.textarea} min-h-20 py-2`}
            placeholder={placeholder}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            {...rest}
            maxLength={maxLength}
            disabled={disabled}
            readOnly={readOnly}
          />
          {showCount && typeof maxLength === 'number' && (
            <span className="absolute bottom-2 end-2 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {`${value?.length ?? 0}/${maxLength}`}
            </span>
          )}
        </div>
      );
    }

    if (type === 'select') {
      return (
        <select
          id={id}
          ref={inputRef}
          className={`${baseField} appearance-none pe-9`}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          {...rest}
          disabled={disabled}
          readOnly={readOnly}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt, i) => (
            <option key={i} value={typeof opt === 'string' ? opt : opt.value}>
              {typeof opt === 'string' ? opt : opt.label}
            </option>
          ))}
        </select>
      );
    }

    if (type === 'file') {
      return (
        <label className={`flex items-center ${sz.gap} ${sz.radius} border ${pal.border} bg-zinc-50 dark:bg-zinc-800 px-3 py-2 cursor-pointer hover:border-zinc-950/20 dark:hover:border-white/20 transition-colors duration-150`}>
          <Upload size={16} strokeWidth={1.5} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
          <span className="text-sm text-zinc-600 dark:text-zinc-300 truncate">{fileName || 'Choose file'}</span>
          <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} {...rest} />
        </label>
      );
    }

    if (type === 'color') {
      return (
        <div className="relative w-full">
          <input
            id={id}
            ref={inputRef}
            type="color"
            className={`h-10 w-full p-1 border ${pal.border} ${sz.radius} bg-zinc-50 dark:bg-zinc-800 cursor-pointer`}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            {...rest}
            disabled={disabled}
            readOnly={readOnly}
          />
        </div>
      );
    }

    if (type === 'range') {
      return (
        <div className="w-full">
          <input
            id={id}
            ref={inputRef}
            type="range"
            min={min ?? 0}
            max={max ?? 100}
            step={step ?? 1}
            value={value}
            onChange={onChange}
            {...rest}
            className="w-full accent-primary cursor-pointer"
          />
        </div>
      );
    }

    if (type === 'password') {
      const labelLeft = iconInside && leadingIcon ? (size === 'sm' ? 'start-9' : size === 'lg' ? 'start-11' : 'start-10') : 'start-3';
      return (
        <div className="relative w-full">
          <input
            id={id}
            ref={inputRef}
            type={showPw ? 'text' : 'password'}
            className={`${baseField} ${padLeftClass} ${padRightClassBase(size)} ${inputClassName} ${floating ? 'peer placeholder-transparent min-h-14 pt-4' : ''}`}
            placeholder={floating ? ' ' : placeholder || ''}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            {...rest}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            min={min}
            max={max}
            step={step}
          />
          {iconInside && leadingIcon && (
            <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-zinc-500 dark:text-zinc-400">
              {leadingIcon}
            </span>
          )}
          {floating && (
            <label
              htmlFor={id}
              className={`absolute ${labelLeft} top-1/2 -translate-y-1/2 text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-150 pointer-events-none peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary`}
            >
              {label}
            </label>
          )}
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 end-2 my-auto h-8 w-8 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
          >
            {showPw ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
          </button>
        </div>
      );
    }

    if (type === 'number') {
      const inc = () => {
        const curr = parseFloat(inputRef.current?.value || value || 0);
        const next = isNaN(curr) ? 0 : curr + (step || 1);
        onChange && onChange({ target: { value: String(next) } });
      };
      const dec = () => {
        const curr = parseFloat(inputRef.current?.value || value || 0);
        const next = isNaN(curr) ? 0 : curr - (step || 1);
        onChange && onChange({ target: { value: String(next) } });
      };
      return (
        <div className="flex items-center gap-2 w-full">
          <button
            type="button"
            onClick={dec}
            aria-label="Decrease"
            className={`h-10 w-10 shrink-0 inline-flex items-center justify-center border border-zinc-950/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer ${sz.radius}`}
          >
            <Minus size={16} strokeWidth={1.5} />
          </button>
          <input
            id={id}
            ref={inputRef}
            type="number"
            className={`${baseField} text-center font-mono tabular-nums ${inputClassName}`}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            {...rest}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            min={min}
            max={max}
            step={step}
          />
          <button
            type="button"
            onClick={inc}
            aria-label="Increase"
            className={`h-10 w-10 shrink-0 inline-flex items-center justify-center border border-zinc-950/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer ${sz.radius}`}
          >
            <Plus size={16} strokeWidth={1.5} />
          </button>
        </div>
      );
    }

    if (type === 'search') {
      return (
        <div className="relative w-full">
          <input
            id={id}
            ref={inputRef}
            type="search"
            className={`${baseField} ${padLeftClass || 'ps-10'} ${clearable ? padRightClassBase(size) : ''} ${inputClassName}`}
            placeholder={placeholder || 'Search'}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            {...rest}
            disabled={disabled}
            readOnly={readOnly}
          />
          <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-zinc-500 dark:text-zinc-400">
            <Search size={16} strokeWidth={1.5} />
          </span>
        </div>
      );
    }

    const labelLeft = iconInside && leadingIcon ? (size === 'sm' ? 'start-9' : size === 'lg' ? 'start-11' : 'start-10') : 'start-3';
    return (
      <div className="relative w-full">
        <input
          id={id}
          ref={inputRef}
          type={type}
          className={`dark:scheme-dark rtl:text-right ${baseField} ${padLeftClass} ${padRightForTrailing} ${inputClassName} ${floating ? 'min-h-14 pt-4 peer placeholder-transparent' : ''}`}
          placeholder={floating ? ' ' : placeholder || ''}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          {...rest}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          min={min}
          max={max}
          step={step}
        />
        {iconInside && leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-zinc-500 dark:text-zinc-400">
            {leadingIcon}
          </span>
        )}
        {floating && (
          <label
            htmlFor={id}
            className={`absolute ${labelLeft} top-1/2 -translate-y-1/2 text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-150 pointer-events-none peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary`}
          >
            {label}
          </label>
        )}
        {iconInside && trailingIcon && (
          <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-zinc-500 dark:text-zinc-400">
            {trailingIcon}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className={`w-full ${className}`}>
      {label && !floating && (
        <label htmlFor={id} className="block mb-2 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          {label} {required && <span className="text-red-600 dark:text-red-400">*</span>}
        </label>
      )}
      <div className={wrapBase}>
        {addonStart && <span className={addonCls}>{addonStart}</span>}
        {!iconInside && leading}
        <div className="flex-1 min-w-0">{renderControl()}</div>
        {!iconInside && trailing}
        {addonEnd && <span className={addonCls}>{addonEnd}</span>}
      </div>
      {(helper || error) && (
        <div className="mt-1.5 text-xs">
          {error ? (
            <span className="text-red-600 dark:text-red-400">{typeof error === 'string' ? error : 'Invalid value'}</span>
          ) : (
            <span className="text-zinc-500 dark:text-zinc-400">{helper}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default Input;
