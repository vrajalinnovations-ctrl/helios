import React, { useRef } from 'react';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { ChevronDown } from 'lucide-react';
import Button from './buttons';
import { useTheme } from '../context/themecontext';

const colorMap = {
  primary: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-primary/10 hover:text-primary',
  },
  secondary: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800',
  },
  success: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-400',
  },
  danger: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400',
  },
  indigo: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-indigo-500/10 hover:text-indigo-700 dark:hover:text-indigo-400',
  },
  warning: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400',
  },
  info: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-400',
  },
  purple: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-400',
  },
  pink: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-pink-500/10 hover:text-pink-700 dark:hover:text-pink-400',
  },
  teal: {
    item: 'text-zinc-700 dark:text-zinc-200 hover:bg-teal-500/10 hover:text-teal-700 dark:hover:text-teal-400',
  },
};

const anchorMap = {
  'bottom-start': 'bottom start',
  'bottom-end': 'bottom end',
  'top-start': 'top start',
  'top-end': 'top end',
};

const TransitionClasses = {
  scale: 'transition duration-150 ease-out origin-top data-closed:opacity-0 data-closed:scale-95 data-leave:duration-100 data-leave:ease-in',
  fade: 'transition duration-150 ease-out data-closed:opacity-0 data-leave:duration-100 data-leave:ease-in',
  slide: 'transition duration-150 ease-out data-closed:opacity-0 data-closed:-translate-y-1 data-leave:duration-100 data-leave:ease-in',
};

const DropDown = ({
  label = 'Dropdown',
  items = [],
  variant = 'outline',
  color = 'primary',
  size = 'md',
  disabled = false,
  icon,
  rightIcon = <ChevronDown size={16} strokeWidth={1.5} />,
  leftIcon,
  onlyIcon = false,
  className = '',
  placement = 'bottom-start',
  transition = 'scale',
  round = 'default',
  justify = false,
  block = false,
  selectedItem,
  onSelect,
  placeholder,
  customPanel,
  controllerRef,
  hoverSwap = false,
  ...props
}) => {
  const buttonRef = useRef(null);
  const anchorTo = anchorMap[placement] || 'bottom start';
  const transitionCls = TransitionClasses[transition] || TransitionClasses.scale;
  const c = colorMap[color] || colorMap.primary;
  const isOpenRef = useRef(false);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Menu as="div" className={`relative inline-block text-start ${className}`}>
      {({ open }) => {
        isOpenRef.current = open;
        if (controllerRef && typeof controllerRef === 'object') {
          controllerRef.current = controllerRef.current || {};
          controllerRef.current.open = () => { if (!isOpenRef.current) buttonRef.current?.click(); };
          controllerRef.current.close = () => { if (isOpenRef.current) buttonRef.current?.click(); };
          controllerRef.current.toggle = () => { buttonRef.current?.click(); };
        }

        let variantToPass = variant;
        let extraClass = '';

        if (variant === 'bgNone') {
          variantToPass = 'outline';
          extraClass = 'bg-transparent border-transparent';
        } else if (variant === 'primary') {
          variantToPass = 'solid';
        } else if (variant === 'secondary') {
          variantToPass = 'soft';
        }

        return (
          <>
            <MenuButton
              {...props}
              as={Button}
              ref={buttonRef}
              variant={variantToPass}
              color={color}
              size={size}
              rounded={round === 'pill' ? 'full' : 'lg'}
              rightIcon={onlyIcon ? null : rightIcon}
              leftIcon={onlyIcon ? (icon || null) : leftIcon}
              iconOnly={onlyIcon}
              disabled={disabled}
              block={block}
              justify={justify}
              className={`${extraClass} ${props.className || ''}`.trim()}
            >
              {onlyIcon ? null : (selectedItem?.label ?? label ?? placeholder ?? 'Select')}
            </MenuButton>

            <MenuItems
              transition
              modal={false}
              anchor={{ to: anchorTo, gap: 6, padding: 8 }}
              className={`z-60 min-w-48 rounded-xl border backdrop-blur-2xl p-1 focus:outline-none ${transitionCls} ${
                isDark
                  ? 'bg-zinc-900/85 border-white/15 text-zinc-100 ring-1 ring-inset ring-white/10 shadow-2xl shadow-black/60'
                  : 'bg-white/85 border-white/80 text-zinc-900 ring-1 ring-inset ring-white shadow-xl shadow-zinc-900/15'
              }`}
            >
              {customPanel ? (
                <div className="py-1">{customPanel}</div>
              ) : (
                <div className="py-1">
                  {items.map((it) => {
                    const key = it.value ?? it.id ?? it.label;
                    const isOption = typeof onSelect === 'function';
                    const isSelected = isOption && selectedItem?.value === it.value;
                    return (
                      <MenuItem key={key} disabled={it.disabled}>
                        {({ focus, disabled: itemDisabled }) => {
                          let itemCls = 'w-full text-start flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150 cursor-pointer ';
                          if (itemDisabled) {
                            itemCls += 'opacity-50 cursor-not-allowed ';
                          } else if (isSelected) {
                            itemCls += 'bg-primary text-white font-medium ';
                          } else if (focus) {
                            itemCls += `${c.item} `;
                          } else {
                            itemCls += `${c.item} `;
                          }
                          return (
                            <button
                              type="button"
                              onClick={isOption ? () => onSelect(it) : it.onClick}
                              className={itemCls}
                            >
                              {it.icon && <span className="w-4 h-4 shrink-0">{it.icon}</span>}
                              <span className="flex-1">{it.label}</span>
                              {isOption && (
                                <span
                                  className={`w-2 h-2 shrink-0 rounded-full ${
                                    isSelected
                                      ? isDark ? 'bg-zinc-100' : 'bg-white'
                                      : 'bg-transparent border border-zinc-400'
                                  }`}
                                  aria-hidden
                                />
                              )}
                              {it.kbd && <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{it.kbd}</span>}
                            </button>
                          );
                        }}
                      </MenuItem>
                    );
                  })}
                </div>
              )}
            </MenuItems>
          </>
        );
      }}
    </Menu>
  );
};

export default DropDown;
