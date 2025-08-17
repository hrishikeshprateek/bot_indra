'use client';

import { useState } from 'react';

export default function Sidebar({ 
  conversations, 
  currentConversationId, 
  onSelectConversation, 
  onNewChat, 
  isOpen,
  onToggle,
  theme,
  onToggleTheme
}) {
  const [hoveredConv, setHoveredConv] = useState(null);

  return (
    <>
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-gray-900 dark:bg-black z-50 
        flex flex-col transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-800 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-green-400 to-teal-500
              flex items-center justify-center shadow-lg hover-glow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-white">CustomGPT</h1>
          </div>

          <button
            onClick={onToggle}
            className="p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-200 hover-scale lg:hidden"
            aria-label="Close sidebar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <button
            onClick={onNewChat}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-white bg-transparent border border-gray-600 hover:bg-gray-800 hover:border-gray-500 rounded-xl transition-all duration-200 hover-lift hover-glow"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New chat
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <div className="space-y-1.5">
            {conversations.map((conv, index) => (
              <div
                key={conv.id}
                onMouseEnter={() => setHoveredConv(conv.id)}
                onMouseLeave={() => setHoveredConv(null)}
                className={`group relative rounded-xl p-3.5 cursor-pointer transition-all duration-200
                  animate-slide-in-left hover-lift ${
                  currentConversationId === conv.id 
                    ? 'bg-gray-800 border-l-3 border-green-500 shadow-md' 
                    : 'hover:bg-gray-800 hover:shadow-md'
                }`}
                style={{ animationDelay: `${index * 40}ms` }}
                onClick={() => onSelectConversation(conv.id)}
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-300 truncate font-medium leading-relaxed">
                      {conv.title || 'New conversation'}
                    </p>
                  </div>

                  {/* Actions Menu */}
                  {hoveredConv === conv.id && (
                    <div className="flex-shrink-0 opacity-100 transition-opacity animate-fade-in">
                      <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200 hover-scale">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="1"/>
                          <circle cx="12" cy="5" r="1"/>
                          <circle cx="12" cy="19" r="1"/>
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 dark:border-gray-700 p-4 space-y-2">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="w-full flex items-center gap-3.5 px-3.5 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-xl transition-all duration-200 hover-lift"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>

          {/* User Account */}
          <div className="flex items-center gap-3.5 px-3.5 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-xl transition-all duration-200 cursor-pointer hover-lift">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white text-xs font-semibold shadow-md">
              U
            </div>
            <span>User Account</span>
          </div>
        </div>
      </div>
    </>
  );
}
