'use client';

import { useState, useRef, useEffect } from 'react';

export default function MessageInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleSuggestionClick = (suggestion) => {
    setMessage(suggestion);
    textareaRef.current?.focus();
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if ((message.trim() || attachedFiles.length > 0) && !isComposing && !disabled) {
      // Create message object with text and files
      const messageData = {
        text: message.trim(),
        files: attachedFiles
      };

      onSendMessage(messageData);
      setMessage('');
      setAttachedFiles([]);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.style.height = '24px';
          textareaRef.current.focus();
        }
      }, 0);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isComposing) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      // Allow common file types
      const allowedTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'image/webp',
        'application/pdf', 'text/plain', 'text/csv',
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      return allowedTypes.includes(file.type) && file.size <= 10 * 1024 * 1024; // 10MB limit
    });

    setAttachedFiles(prev => [...prev, ...validFiles].slice(0, 5)); // Max 5 files

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="9" cy="9" r="2"/>
          <path d="M21 15l-3.5-3.5L9 20"/>
        </svg>
      );
    } else if (fileType === 'application/pdf') {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10,9 9,9 8,9"/>
        </svg>
      );
    } else {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
        </svg>
      );
    }
  };

  const canSend = (message.trim() || attachedFiles.length > 0) && !isComposing && !disabled;

  return (
    <div className="relative">
      {/* File Attachments Preview - Mobile Responsive */}
      {attachedFiles.length > 0 && (
        <div className="mb-2 sm:mb-3 space-y-2">
          <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
            Attached Files ({attachedFiles.length}/5)
          </div>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {attachedFiles.map((file, index) => (
              <div key={index} className="flex items-center gap-1 sm:gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-xs">
                <div className="text-gray-500 dark:text-gray-400">
                  {getFileIcon(file.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate font-medium text-gray-900 dark:text-gray-100 max-w-[100px] sm:max-w-none">
                    {file.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {formatFileSize(file.size)}
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                  title="Remove file"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Compact Main Input Area - Mobile Responsive */}
      <form onSubmit={handleSubmit}>
        <div
          className={`relative flex items-center bg-white dark:bg-gray-700 rounded-xl sm:rounded-2xl border transition-all duration-200 shadow-sm dark:shadow-gray-900/20 ${
            isDragOver 
              ? 'border-blue-400 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' 
              : 'border-gray-200 dark:border-gray-600 focus-within:border-gray-300 dark:focus-within:border-gray-500'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* Drag & Drop Overlay - Mobile Responsive */}
          {isDragOver && (
            <div className="absolute inset-0 bg-blue-50/80 dark:bg-blue-900/40 rounded-xl sm:rounded-2xl flex items-center justify-center z-10">
              <div className="text-blue-600 dark:text-blue-400 text-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto mb-1 sm:w-6 sm:h-6">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7,10 12,15 17,10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <div className="text-xs sm:text-sm font-medium">Drop files here</div>
              </div>
            </div>
          )}

          {/* File Upload Button - Mobile Responsive */}
          <div className="flex-shrink-0 pl-2 sm:pl-3">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              accept="image/*,application/pdf,.txt,.csv,.doc,.docx,.xls,.xlsx"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-all duration-200"
              title="Attach files"
              disabled={disabled}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-[18px] sm:h-[18px]">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
              </svg>
            </button>
          </div>

          {/* Text Input - Mobile Responsive */}
          <div className="flex-1 min-w-0 py-2 sm:py-2.5">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder="Message CustomGPT..."
              disabled={disabled}
              className="w-full bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-none leading-5 sm:leading-6 max-h-32 min-h-[20px] sm:min-h-[24px] border-none outline-none text-sm sm:text-base"
              rows={1}
              style={{ height: message ? 'auto' : '20px' }}
            />
          </div>

          {/* Send Button - Mobile Responsive */}
          <div className="flex-shrink-0 pr-2 sm:pr-3">
            <button
              type="submit"
              disabled={!canSend}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                canSend
                  ? 'bg-gray-900 dark:bg-white hover:bg-gray-700 dark:hover:bg-gray-200 text-white dark:text-gray-900 shadow-sm hover:shadow-md transform hover:scale-105'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
              }`}
            >
              {disabled ? (
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-gray-300 border-t-gray-600 dark:border-gray-500 dark:border-t-gray-300 rounded-full animate-spin"></div>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
                  <path d="M7 17L17 7"/>
                  <path d="M17 7H7"/>
                  <path d="M17 7V17"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Compact Footer - Mobile Responsive */}
      <div className="flex items-center justify-center mt-1.5 sm:mt-2 text-xs text-gray-500 dark:text-gray-400">
        <span className="text-center">CustomGPT can make mistakes. Check important info.</span>
      </div>
    </div>
  );
}
