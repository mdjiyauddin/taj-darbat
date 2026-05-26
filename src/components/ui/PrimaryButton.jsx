import React from 'react';

/**
 * PrimaryButton Component - Premium gold-shimmer CTA button.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {Function} [props.onClick]
 * @param {string} [props.className]
 * @param {string} [props.type]
 * @param {boolean} [props.disabled]
 */
export default function PrimaryButton({
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-shimmer text-obsidian font-clean font-semibold text-xs tracking-[0.15em] uppercase px-10 py-4 rounded-sm cursor-pointer border-none inline-block transition-all duration-300 hover:scale-[1.02] hover:shadow-gold-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
