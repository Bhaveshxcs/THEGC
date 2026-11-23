import React from 'react';

export default function AdminAvatar({ className = "w-24 h-24", animated = false }) {
  return (
    <div className={`relative inline-block ${className}`}>
      {animated && (
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-400 opacity-75 blur-md animate-pulse" />
      )}
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full rounded-full shadow-2xl"
      >
        <defs>
          <linearGradient id="admin_avatar_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#admin_avatar_bg)" />
        <path
          d="M52 108 C48 52 80 34 100 34 C120 34 152 52 148 108 L148 150 L52 150 Z"
          fill="#1b1030"
        />
        <path
          d="M40 200 C42 160 70 148 100 148 C130 148 158 160 160 200 Z"
          fill="#22d3ee"
        />
        <rect x="90" y="132" width="20" height="22" rx="8" fill="#f1c9a5" />
        <ellipse cx="100" cy="102" rx="38" ry="42" fill="#f8d9bd" />
        <path
          d="M62 96 C62 62 82 52 100 52 C118 52 138 62 138 96 C122 84 108 74 100 66 C90 78 76 88 62 96 Z"
          fill="#1b1030"
        />
        <ellipse cx="85" cy="104" rx="4" ry="5.5" fill="#1b1030" />
        <ellipse cx="115" cy="104" rx="4" ry="5.5" fill="#1b1030" />
        <circle cx="86.5" cy="102" r="1.4" fill="#fff" />
        <circle cx="116.5" cy="102" r="1.4" fill="#fff" />
        <circle cx="76" cy="118" r="5" fill="#f9a8b8" opacity=".6" />
        <circle cx="124" cy="118" r="5" fill="#f9a8b8" opacity=".6" />
        <path
          d="M89 122 Q100 132 111 122"
          stroke="#c2415d"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
