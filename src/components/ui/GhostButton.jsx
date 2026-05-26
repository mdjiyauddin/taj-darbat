import React from 'react';

/**
 * GhostButton Component - Elegant outline button with a sliding background hover effect.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {Function} [props.onClick]
 * @param {string} [props.className]
 * @param {string} [props.type]
 */
export default function GhostButton({
  children,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group relative overflow-hidden border border-gold-true text-gold-true font-clean font-semibold text-xs tracking-[0.15em] uppercase px-10 py-4 rounded-sm cursor-pointer inline-block bg-transparent transition-all duration-300 hover:shadow-gold active:scale-[0.98] ${className}`}
      {...props}
    >
      {/* Sliding background layer */}
      <span className="absolute inset-0 bg-gold-true transform -translate-x-full group-hover:translate-x-0 transition-transform duration-[350ms] ease-luxury z-0 pointer-events-none" />
      
      {/* Button content */}
      <span className="relative z-10 transition-colors duration-300 group-hover:text-obsidian block">
        {children}
      </span>
    </button>
  );
}
