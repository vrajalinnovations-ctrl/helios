import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X } from 'lucide-react';
import Button from './buttons';

const colorTokens = {
  primary: { border: 'border-primary/40', head: 'text-primary' },
  secondary: { border: 'border-zinc-950/15 dark:border-white/15', head: 'text-zinc-900 dark:text-zinc-100' },
  success: { border: 'border-emerald-600/30', head: 'text-emerald-700 dark:text-emerald-400' },
  danger: { border: 'border-red-600/30', head: 'text-red-600 dark:text-red-400' },
  warning: { border: 'border-amber-500/30', head: 'text-amber-700 dark:text-amber-400' },
  info: { border: 'border-cyan-500/30', head: 'text-cyan-700 dark:text-cyan-400' },
  purple: { border: 'border-violet-500/30', head: 'text-violet-700 dark:text-violet-400' },
  pink: { border: 'border-pink-500/30', head: 'text-pink-700 dark:text-pink-400' },
  cyan: { border: 'border-cyan-500/30', head: 'text-cyan-700 dark:text-cyan-400' },
  teal: { border: 'border-teal-500/30', head: 'text-teal-700 dark:text-teal-400' },
  indigo: { border: 'border-indigo-500/30', head: 'text-indigo-700 dark:text-indigo-400' },
};

const sizeMap = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
};

const drawerSizeMap = {
  sm: 'w-11/12 sm:w-80',
  md: 'w-11/12 sm:w-96',
  lg: 'w-11/12 sm:max-w-lg',
  xl: 'w-11/12 sm:max-w-xl',
};

const containerAlign = {
  center: 'items-center',
  top: 'items-start pt-10',
};

const TransitionCfg = {
  scale: {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 scale-95', enterTo: 'opacity-100 scale-100',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 scale-100', leaveTo: 'opacity-0 scale-95',
  },
  fade: {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0', enterTo: 'opacity-100',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100', leaveTo: 'opacity-0',
  },
  'slide-up': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 translate-y-4', enterTo: 'opacity-100 translate-y-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-y-0', leaveTo: 'opacity-0 translate-y-4',
  },
  'slide-start': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 -translate-x-full', enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 -translate-x-full',
  },
  'slide-end': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 translate-x-full', enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 translate-x-full',
  },
};

const getPanelClasses = (variant, color) => {
  const tok = colorTokens[color] || colorTokens.secondary;
  switch (variant) {
    case 'outline':
      return `bg-white/85 dark:bg-zinc-900/85 backdrop-blur-2xl border-2 ${tok.border}`;
    case 'glass':
      return 'bg-white/70 dark:bg-zinc-900/65 backdrop-blur-2xl border border-white/80 dark:border-white/15 ring-1 ring-inset ring-white dark:ring-white/10';
    case 'solid':
    default:
      return 'bg-white/85 dark:bg-zinc-900/80 backdrop-blur-2xl border border-white/80 dark:border-white/15 ring-1 ring-inset ring-white dark:ring-white/10';
  }
};

const Modal = ({
  open,
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  color = 'primary',
  variant = 'solid',
  position = 'center',
  transition = 'scale',
  mode = 'dialog',
  showClose = true,
  primaryAction,
  secondaryAction,
  isRTL = false,
  isOverflow = true,
}) => {
  const tok = colorTokens[color] || colorTokens.primary;
  const isDrawer = mode === 'drawer-left' || mode === 'drawer-right';

  let effectiveTransition = transition;
  let drawerPosition = '';
  let actualSide = '';

  if (isDrawer) {
    if (isRTL) {
      if (mode === 'drawer-right') {
        actualSide = 'left';
        drawerPosition = 'justify-start';
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition;
      } else {
        actualSide = 'right';
        drawerPosition = 'justify-end';
        effectiveTransition = transition === 'scale' ? 'slide-start' : transition;
      }
    } else {
      if (mode === 'drawer-right') {
        actualSide = 'right';
        drawerPosition = 'justify-end';
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition;
      } else {
        actualSide = 'left';
        drawerPosition = 'justify-start';
        effectiveTransition = transition === 'scale' ? 'slide-start' : transition;
      }
    }
  }

  const T = TransitionCfg[effectiveTransition] || TransitionCfg.scale;
  const drawerRounding = isDrawer
    ? (actualSide === 'right' ? 'rounded-s-2xl' : 'rounded-e-2xl')
    : 'rounded-2xl';

  const isOpenResolved = Boolean(open ?? isOpen);

  return (
    <Transition show={isOpenResolved} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="transition-opacity ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-zinc-950/50 backdrop-blur-xs" />
        </Transition.Child>

        <div
          className={`fixed inset-0 flex ${isDrawer ? 'items-stretch' : containerAlign[position] || containerAlign.center} ${
            isDrawer ? drawerPosition : 'justify-center'
          } ${isDrawer ? '' : 'px-4'}`}
        >
          <Transition.Child
            as={Fragment}
            enter={T.enter}
            enterFrom={T.enterFrom}
            enterTo={T.enterTo}
            leave={T.leave}
            leaveFrom={T.leaveFrom}
            leaveTo={T.leaveTo}
          >
            <Dialog.Panel
              className={`
                ${
                  isDrawer
                    ? `h-full flex flex-col min-h-screen max-h-screen ${drawerSizeMap[size] || drawerSizeMap.md}`
                    : `w-full ${sizeMap[size] || sizeMap.md} max-h-screen flex flex-col`
                }
                ${getPanelClasses(variant, color)}
                ${drawerRounding}
                text-zinc-900 dark:text-zinc-100 shadow-xl dark:shadow-none focus:outline-none ${isOverflow ? 'overflow-hidden' : ''}
              `}
            >
              {(title || showClose) && (
                <div className="shrink-0 px-5 py-4 border-b border-zinc-950/10 dark:border-white/10 flex items-start justify-between gap-4">
                  <div>
                    {title && <Dialog.Title className={`text-base font-medium ${tok.head}`}>{title}</Dialog.Title>}
                    {description && (
                      <Dialog.Description className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        {description}
                      </Dialog.Description>
                    )}
                  </div>
                  {showClose && (
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close"
                      className="w-8 h-8 rounded-lg border border-zinc-950/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0"
                    >
                      <X size={16} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              )}

              <div className="px-5 py-4 flex-1 overflow-y-auto text-sm text-zinc-600 dark:text-zinc-300">
                {children}
              </div>

              {(primaryAction || secondaryAction) && (
                <div className="shrink-0 px-5 py-4 border-t border-zinc-950/10 dark:border-white/10 flex items-center justify-end gap-3">
                  {secondaryAction && (
                    <Button
                      variant={secondaryAction.variant || 'outline'}
                      color={secondaryAction.color || 'secondary'}
                      onClick={secondaryAction.onClick}
                      size="md"
                    >
                      {secondaryAction.label || 'Cancel'}
                    </Button>
                  )}
                  {primaryAction && (
                    <Button
                      variant={primaryAction.variant || 'solid'}
                      color={primaryAction.color || color}
                      onClick={primaryAction.onClick}
                      size="md"
                    >
                      {primaryAction.label || 'Confirm'}
                    </Button>
                  )}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal;
