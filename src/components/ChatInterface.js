'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import sampleData from '../data/sampleData.json';

export default function ChatInterface() {
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setConversations(sampleData.conversations);
    setCurrentConversationId(sampleData.currentConversation);
  }, [theme]);

  const currentConversation = conversations.find(
    conv => conv.id === currentConversationId
  );

  const createNewChat = () => {
    const newConv = {
      id: `conv${Date.now()}`,
      title: 'New chat',
      timestamp: new Date().toISOString(),
      messages: []
    };
    setConversations([newConv, ...conversations]);
    setCurrentConversationId(newConv.id);
  };

  const selectConversation = (conversationId) => {
    setCurrentConversationId(conversationId);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const sendMessage = async (messageData) => {
    if (!currentConversation || isLoading) return;

    const userMessage = {
      id: `msg${Date.now()}`,
      role: 'user',
      content: messageData.text, // Extract text property
      timestamp: new Date().toISOString()
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === currentConversationId) {
        return {
          ...conv,
          messages: [...conv.messages, userMessage],
          title: conv.messages.length === 0 ? messageData.text.slice(0, 50) : conv.title
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setIsLoading(true);

    setTimeout(() => {
      const responses = [
        `Thank you for your message: "${messageData.text}"\n\n**This is a modern CustomGPT-style interface** with beautiful, professional design. Here's what makes it special:\n\n• **Clean Design**: Pixel-perfect CustomGPT styling\n• **Responsive Layout**: Works seamlessly on all devices\n• **Dark/Light Themes**: Professional color schemes\n• **Smooth Animations**: Elegant micro-interactions\n• **Rich Text Support**: Full markdown formatting support\n\nThe interface is built with React + Next.js and styled with modern CSS for optimal performance and beautiful visuals.\n\nHow can I assist you further?`,

        `Great question about "${messageData.text}"!\n\n## Modern AI Interface Features\n\n**Design Excellence:**\n• Pixel-perfect CustomGPT/OpenAI styling\n• Beautiful typography and spacing\n• Professional color palette\n• Elegant hover effects and animations\n\n**Technical Features:**\n• Real-time messaging simulation\n• Conversation history management\n• Theme switching capabilities\n• Mobile-responsive design\n• Rich text and markdown rendering\n\nWhat would you like to explore next?`,

        `I understand you're asking about "${messageData.text}"\n\n**This interface demonstrates:**\n\n• **Modern Web Design**: Clean, professional appearance matching CustomGPT\n• **User Experience**: Intuitive interactions and smooth navigation\n• **Performance**: Lightning-fast rendering with smooth animations\n• **Accessibility**: Proper focus states and keyboard navigation\n• **Professional Polish**: Every detail crafted for a premium feel\n\nThe design follows CustomGPT's exact visual language while adding subtle improvements for enhanced usability.\n\nFeel free to ask me anything else!`
      ];

      const assistantMessage = {
        id: `msg${Date.now() + 1}`,
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString()
      };

      setConversations(prev => prev.map(conv => {
        if (conv.id === currentConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, assistantMessage]
          };
        }
        return conv;
      }));

      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-800 overflow-hidden">
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onSelectConversation={selectConversation}
        onNewChat={createNewChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className={`flex-1 flex flex-col transition-all duration-300 ease-out ${
        sidebarOpen ? 'lg:ml-64' : 'ml-0'
      }`}>
        <ChatArea
          conversation={currentConversation}
          onSendMessage={sendMessage}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isLoading={isLoading}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>

      {/* Mobile overlay for sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40 transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
