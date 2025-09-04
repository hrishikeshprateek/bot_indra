'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import IntentProcessing from './IntentProcessing';
import EnrollmentChart from './EnrollmentChart';

export default function ChatMessage({ message, theme = 'dark' }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const renderContent = (content) => {
    // Handle special message types
    if (content && typeof content === 'object') {
      if (content.type === 'intent_processing') {
        return (
          <IntentProcessing
            steps={content.steps}
            onComplete={content.onComplete}
          />
        );
      }

      if (content.type === 'enrollment_response') {
        return (
          <div>
            <div className="mb-4">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({node, inline, className, children, ...props}) {
                    return !inline ? (
                      <pre className="bg-gray-900 text-white rounded-lg p-4 overflow-x-auto my-4"><code>{children}</code></pre>
                    ) : (
                      <code className="bg-gray-200 dark:bg-gray-700 rounded px-1 py-0.5 text-sm">{children}</code>
                    );
                  },
                  ul({children, ...props}) {
                    return <ul className="list-disc pl-6 mb-4" {...props}>{children}</ul>;
                  },
                  ol({children, ...props}) {
                    return <ol className="list-decimal pl-6 mb-4" {...props}>{children}</ol>;
                  },
                  li({children, ...props}) {
                    return <li className="mb-1" {...props}>{children}</li>;
                  },
                  h2({children, ...props}) {
                    return <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-100" {...props}>{children}</h2>;
                  },
                  h3({children, ...props}) {
                    return <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200" {...props}>{children}</h3>;
                  },
                  p({children, ...props}) {
                    return <p className="mb-3 text-gray-700 dark:text-gray-300" {...props}>{children}</p>;
                  },
                  strong({children, ...props}) {
                    return <strong className="font-semibold text-gray-900 dark:text-gray-100" {...props}>{children}</strong>;
                  },
                  table({children, ...props}) {
                    return (
                      <div className="overflow-x-auto my-4">
                        <table className="min-w-full border border-gray-300 dark:border-gray-600 rounded-lg" {...props}>
                          {children}
                        </table>
                      </div>
                    );
                  },
                  thead({children, ...props}) {
                    return <thead className="bg-gray-100 dark:bg-gray-700" {...props}>{children}</thead>;
                  },
                  tbody({children, ...props}) {
                    return <tbody className="bg-white dark:bg-gray-800" {...props}>{children}</tbody>;
                  },
                  tr({children, ...props}) {
                    return <tr className="border-b border-gray-200 dark:border-gray-600" {...props}>{children}</tr>;
                  },
                  th({children, ...props}) {
                    return <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100 border-r border-gray-300 dark:border-gray-600 last:border-r-0" {...props}>{children}</th>;
                  },
                  td({children, ...props}) {
                    return <td className="px-4 py-3 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-600 last:border-r-0" {...props}>{children}</td>;
                  },
                }}
              >
                {content.text}
              </ReactMarkdown>
            </div>
            {content.chartData && (
              <EnrollmentChart data={content.chartData} chartType={content.chartType} theme={theme} />
            )}
          </div>
        );
      }
    }

    // Ensure content is a string
    const contentStr = typeof content === 'string' ? content : String(content || '');
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({node, inline, className, children, ...props}) {
            return !inline ? (
              <pre className="bg-gray-900 text-white rounded-lg p-4 overflow-x-auto my-4"><code>{children}</code></pre>
            ) : (
              <code className="bg-gray-200 dark:bg-gray-700 rounded px-1 py-0.5 text-sm">{children}</code>
            );
          },
          ul({children, ...props}) {
            return <ul className="list-disc pl-6 mb-4" {...props}>{children}</ul>;
          },
          ol({children, ...props}) {
            return <ol className="list-decimal pl-6 mb-4" {...props}>{children}</ol>;
          },
          li({children, ...props}) {
            return <li className="mb-1" {...props}>{children}</li>;
          },
        }}
      >
        {contentStr}
      </ReactMarkdown>
    );
  };

  // User messages - centered with consistent max-width - Mobile Responsive
  if (isUser) {
    return (
      <div className="w-full px-3 sm:px-4 py-2">
        <div className="max-w-4xl mx-auto flex justify-end">
          <div className="flex items-start gap-2 sm:gap-3 max-w-[85%] sm:max-w-3xl flex-row-reverse">
            {/* Avatar - Responsive size */}
            <div className="flex-shrink-0">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md bg-blue-500 text-white">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </div>

            {/* Message Bubble - Mobile Responsive */}
            <div className="flex flex-col items-end">
              {/* Name Label - Responsive */}
              <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2 flex-row-reverse">
                <span className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">You</span>
              </div>

              {/* Message Content Bubble - Responsive */}
              <div className="relative px-3 sm:px-4 py-2 sm:py-3 rounded-2xl shadow-md max-w-[280px] sm:max-w-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white ml-4 sm:ml-8">
                {/* Chat bubble tail - Responsive */}
                <div className="absolute top-3 sm:top-4 w-2 h-2 sm:w-3 sm:h-3 transform rotate-45 -left-1 sm:-left-1.5 bg-gradient-to-br from-blue-500 to-blue-600"></div>

                <div className="relative z-10 text-sm sm:text-base">
                  {renderContent(message.content)}
                </div>
              </div>

              {/* Timestamp - Responsive */}
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 mr-1 sm:mr-2">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AI messages - centered with consistent max-width - Mobile Responsive
  return (
    <div className="group relative transition-all duration-300">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-start gap-3 sm:gap-6">
        {/* Avatar - Responsive size */}
        <div className="flex-shrink-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-medium text-sm shadow-md transition-all duration-200 bg-gradient-to-r from-green-400 to-teal-500 text-white hover-glow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white sm:w-[18px] sm:h-[18px]">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Content - Mobile Responsive */}
        <div className="flex-1 min-w-0">
          {/* Role Label - Responsive */}
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-gray-100">CustomGPT</span>
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full border border-green-200 dark:border-green-700">
              AI Assistant
            </span>
          </div>

          {/* Message Content - Responsive typography */}
          <div className="message-content prose prose-gray dark:prose-invert max-w-none text-sm sm:text-base">
            {renderContent(message.content)}
          </div>

          {/* Actions - Mobile Responsive */}
          <div className="flex items-center gap-1 sm:gap-2 mt-4 sm:mt-6 opacity-100 transition-all duration-200 flex-wrap">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1 sm:py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200"
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[14px] sm:h-[14px]">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span className="hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[14px] sm:h-[14px]">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                  </svg>
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>

            <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1 sm:py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-xl transition-all duration-200">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[14px] sm:h-[14px]">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
              </svg>
              <span className="hidden sm:inline">Good</span>
            </button>

            <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1 sm:py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[14px] sm:h-[14px]">
                <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>
              </svg>
              <span className="hidden sm:inline">Bad</span>
            </button>

            <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1 sm:py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[14px] sm:h-[14px]">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              </svg>
              <span className="hidden sm:inline">Regenerate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}