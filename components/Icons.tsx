
import React from 'react';

export const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.685c2.155 1.583 2.155 4.904 0 6.488A12.18 12.18 0 0015 19.128zM12 12.75a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" />
  </svg>
);

export const PuzzlePieceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-1.719-.698-3.308-1.83-4.44-1.133-1.132-2.722-1.83-4.44-1.83s-3.308.698-4.44 1.83-1.83 2.722-1.83 4.44v.258c0 1.431.932 2.72 2.25 3.235v.251a4.5 4.5 0 004.5 4.5h.334a4.5 4.5 0 004.5-4.5v-.251c1.318-.515 2.25-1.804 2.25-3.235v-.258zM14.25 6.087a4.5 4.5 0 014.5 4.5v.334a4.5 4.5 0 01-4.5 4.5h-.251c-1.431-.932-2.72-2.25-3.235-2.25h-.251a4.5 4.5 0 01-4.5-4.5v-.334c.515-1.318 1.804-2.25 3.235-2.25h.251a4.5 4.5 0 014.5-4.5h.334z" />
  </svg>
);

export const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

export const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);
