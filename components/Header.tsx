
import React from 'react';

const MilkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
    <path d="M5 4a1 1 0 011-1h8a1 1 0 011 1v2h2a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h2V4zm2 0v2h6V4H7zm-3 4v2h2V8H4zm4 0v2h2V8H8zm4 0v2h2V8h-2zm-4 4v2h2v-2H8zm4 0v2h2v-2h-2z" />
  </svg>
);


export default function Header() {
  return (
    <header className="bg-indigo-600 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <MilkIcon />
            <h1 className="text-2xl font-bold text-white">
              Milk Procurement Tracker
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
