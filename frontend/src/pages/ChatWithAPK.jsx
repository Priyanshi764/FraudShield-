import { useState, useRef, useEffect } from 'react';
import { chatService, getErrorMessage } from '../services/api';
import './ChatWithAPK.css';

function ChatWithAPK({ analysisResult }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !analysisResult) return;

    setError(null);
    const userMessage = input;
    setInput('');
    
    // Add user message to chat
    setMessages(prev => [...prev, {
      type: 'user',
      text: userMessage,
      timestamp: new Date()
    }]);

    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(analysisResult, userMessage);
      
      // Add AI response to chat
      setMessages(prev => [...prev, {
        type: 'assistant',
        text: response.data.answer,
        timestamp: new Date()
      }]);
    } catch (err) {
      setError(getErrorMessage(err));
      // Add error message
      setMessages(prev => [...prev, {
        type: 'error',
        text: 'Failed to get response from AI analyst. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!analysisResult) {
    return (
      <div className="chat-container">
        <h2>💬 Ask the AI Analyst</h2>
        <p className="subtitle">Chat with our AI security expert about APK analysis</p>
        
        <div className="empty-chat">
          <p className="empty-icon">🤖</p>
          <h3>No Analysis to Discuss</h3>
          <p>Upload and analyze an APK file first to chat with the AI analyst about the results.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <h2>💬 Ask the AI Analyst</h2>
      <p className="subtitle">Chat with our AI security expert about: <strong>{analysisResult.app_name}</strong></p>

      {error && <div className="error-message">❌ {error}</div>}

      <div className="chat-box">
        <div className="messages-container">
          {messages.length === 0 && (
            <div className="welcome-message">
              <p className="welcome-icon">🤖</p>
              <h4>Welcome to the AI Analyst</h4>
              <p>Ask me any questions about the APK analysis results, including:</p>
              <ul>
                <li>What permissions are dangerous and why?</li>
                <li>What are the potential security risks?</li>
                <li>How can I mitigate these threats?</li>
                <li>What do specific permissions do?</li>
                <li>Is this app safe to install?</li>
              </ul>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`message message-${msg.type}`}>
              <div className="message-avatar">
                {msg.type === 'user' ? '👤' : msg.type === 'error' ? '⚠️' : '🤖'}
              </div>
              <div className="message-content">
                <p>{msg.text}</p>
                <span className="message-time">
                  {msg.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message message-loading">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form className="input-area" onSubmit={handleSendMessage}>
          <input
            type="text"
            className="message-input"
            placeholder="Ask about the APK analysis... (e.g., What permissions does this app request?)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="send-button"
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? '⟳' : '📤'}
          </button>
        </form>
      </div>

      <div className="chat-info">
        <p>💡 <strong>Tip:</strong> The AI analyst has access to the full analysis results including permissions, activities, threat analysis, and MITRE ATT&CK mappings.</p>
      </div>
    </div>
  );
}

export default ChatWithAPK;
