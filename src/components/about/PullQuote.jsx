import React from 'react';

export default function PullQuote() {
  return (
    <section className="bg-mahogany border-y border-gold-true/15 py-24 text-center noise-overlay relative">
      <svg
        className="mx-auto mb-6 opacity-20"
        width="60"
        height="48"
        viewBox="0 0 60 48"
        fill="#C9A84C"
        aria-hidden
      >
        <path d="M0 48V28C0 12 12 0 28 0V12C18 12 12 18 12 28H28V48H0ZM32 48V28C32 12 44 0 60 0V12C50 12 44 18 44 28H60V48H32Z" />
      </svg>
      <blockquote className="font-royal italic text-4xl md:text-5xl text-ivory max-w-[600px] mx-auto leading-snug px-6 select-text">
        &ldquo;Swaad wahi jo dil mein utar jaye.&rdquo;
      </blockquote>
      <p className="font-clean text-sm text-gold-deep tracking-widest uppercase mt-8">— Taj Dabar, Azamgarh</p>
    </section>
  );
}
