'use client';

import {useEffect, useRef} from 'react';
import ChatMessage from './ChatMessage';
import MessageInput from './MessageInput';

export default function ChatArea({
                                     conversation,
                                     onSendMessage,
                                     onToggleSidebar,
                                     isLoading,
                                     theme,
                                     onToggleTheme
                                 }) {
    const messagesEndRef = useRef(null);
    const messagesContainerRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    };

    useEffect(() => {
        scrollToBottom();
    }, [conversation?.messages, isLoading]);

    const handleSuggestionClick = (text) => {
        const textarea = document.querySelector('textarea');
        if (textarea) {
            textarea.value = text;
            textarea.focus();
        }
    };

    const suggestions = [
        'What can you do?',
        'Tell me a joke',
        'Summarize this article'
    ];

    return (
        <div className="flex-1 flex flex-col h-screen bg-white dark:bg-gray-800">
            {/* Clean Header - Mobile Responsive */}
            <div
                className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
                <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                    <button
                        onClick={onToggleSidebar}
                        className="p-2 sm:p-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 lg:hidden"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" className="sm:w-5 sm:h-5">
                            <line x1="3" y1="6" x2="21" y2="6"/>
                            <line x1="3" y1="12" x2="21" y2="12"/>
                            <line x1="3" y1="18" x2="21" y2="18"/>
                        </svg>
                    </button>

                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        <div
                            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-r from-green-400 to-teal-500 flex items-center justify-center shadow-md hover-glow flex-shrink-0">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                                 className="text-white sm:w-[18px] sm:h-[18px]">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"
                                      strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                      strokeLinejoin="round"/>
                                <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                      strokeLinejoin="round"/>
                            </svg>
                        </div>
                        <h1 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100 truncate">
                            {conversation?.title || 'ChatGPT'}
                        </h1>
                    </div>
                </div>

                <button
                    onClick={onToggleTheme}
                    className="p-2 sm:p-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 flex-shrink-0"
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" className="sm:w-[18px] sm:h-[18px]">
                            <circle cx="12" cy="12" r="5"/>
                            <path
                                d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                        </svg>
                    ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" className="sm:w-[18px] sm:h-[18px]">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                        </svg>
                    )}
                </button>
            </div>
            {/* Add responsive padding below header */}
            <div className="h-2 sm:h-4"/>

            {/* Messages Area - Mobile Responsive */}
            <div ref={messagesContainerRef} className="flex-1 overflow-y-auto">
                {!conversation || conversation.messages.length === 0 ? (
                    /* Modernized Start Chat Page - Mobile Responsive */
                    <div className="flex items-center justify-center h-full p-4 sm:p-6">
                        <div className="text-center max-w-xs sm:max-w-2xl lg:max-w-4xl animate-fade-in">
                            {/* Main Logo/Icon - Responsive size */}
                            <div
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-4 sm:mb-6 flex items-center justify-center shadow-xl">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                                     className="text-white sm:w-10 sm:h-10">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"
                                          strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2"
                                          strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2"
                                          strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>

                            {/* Welcome Message - Responsive typography */}
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 dark:text-gray-200 mb-3 sm:mb-4">
                                Welcome to Your Custom GPT
                            </h1>
                            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 px-2">
                                Start a conversation to explore the power of AI. Your journey begins here.
                            </p>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 sm:mb-6 px-2">
                                Suggestions: &quot;What can you do?&quot;, &quot;Tell me a joke&quot;, &quot;Summarize this article.&quot;
                            </p>

                            {/* Suggestions Tabs - Mobile Responsive */}
                            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mb-4 sm:mb-6 px-2">
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSuggestionClick(suggestion)}
                                        className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 text-sm sm:text-base"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>

                            {/* Call to Action Button - Responsive */}
                            <button
                                className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-400 to-teal-500 text-white font-medium rounded-lg shadow-md hover:from-green-500 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-green-300 text-sm sm:text-base">
                                Start Chatting
                            </button>
                        </div>
                    </div>
                ) : (
                    /* Messages - Mobile Responsive */
                    <div className="w-full">
                        {conversation.messages.map((message, index) => (
                            <div key={message.id} className="animate-fade-in"
                                 style={{animationDelay: `${index * 50}ms`}}>
                                <ChatMessage message={message} theme={theme} />
                            </div>
                        ))}

                        {/* Loading State - Removed hover effect */}
                        {isLoading && (
                            <div className="animate-fade-in">
                                <div className="flex items-start gap-6 px-6 py-8 transition-colors max-w-4xl mx-auto">
                                    <div
                                        className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-teal-500 flex items-center justify-center flex-shrink-0 shadow-md">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                             className="text-white">
                                            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"
                                                  strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2"
                                                  strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2"
                                                  strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    <div className="flex-1 space-y-3">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="font-semibold text-gray-900 dark:text-gray-100 text-base">CustomGPT</span>
                                            <span
                                                className="px-2.5 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full border border-green-200 dark:border-green-700">
                        AI Assistant
                      </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="loading-dots">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>
                                            <span
                                                className="text-sm text-gray-500 dark:text-gray-400">Thinking...</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef}/>
                    </div>
                )}
            </div>

            {/* Compact Message Input Area - Mobile Responsive */}
            <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div className="max-w-4xl mx-auto p-3 sm:p-4">
                    <MessageInput
                        onSendMessage={onSendMessage}
                        disabled={isLoading}
                    />
                </div>
            </div>
        </div>
    );
}