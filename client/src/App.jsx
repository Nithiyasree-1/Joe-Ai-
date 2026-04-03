import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Menu, MoreVertical, Mic, Send } from 'lucide-react';
import './index.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        message: userMessage.text
      });

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: response.data.reply,
      };
      
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
      
      let errorText = "Sorry, I couldn't connect to the server. Please ensure the backend is running.";
      if (error.response?.data?.details) {
        errorText = "API Error: " + error.response.data.details;
      }
      
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: errorText,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex justify-center h-screen bg-[#1a1a1a] text-white">
      
      {/* Mobile-oriented Chat Container */}
      <div className="flex flex-col h-full w-full max-w-[450px] relative bg-[#1a1a1a] border-x border-[#222]">
        
        {/* Top App Bar */}
        <header className="flex items-center justify-between p-5 bg-[#1a1a1a] z-10 sticky top-0">
          <button className="text-[#a0a0a0] hover:text-white transition-colors">
            <Menu size={22} />
          </button>
          <div className="text-base font-semibold tracking-wide text-[#e0e0e0]">
            JoeAi
          </div>
          <button className="text-[#a0a0a0] hover:text-white transition-colors">
            <MoreVertical size={22} />
          </button>
        </header>

        {/* Message container */}
        <div className="flex-1 w-full overflow-y-auto chat-scroll px-5 pb-28 flex flex-col space-y-6 pt-2">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            
            return (
              <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  px-5 py-3.5 text-[14px] leading-relaxed max-w-[85%]
                  ${isUser 
                    ? 'bg-[#2a2a2a] text-white rounded-3xl rounded-tr-md' 
                    : 'bg-[#ef3333] text-white rounded-3xl rounded-tl-md'
                  }
                `}>
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex justify-start w-full">
              <div className="px-5 py-4 bg-[#ef3333] text-white rounded-3xl rounded-tl-md max-w-[85%]">
                 <div className="flex items-center gap-1.5 opacity-90">
                    <div className="w-1.5 h-1.5 rounded-full bg-white typing-dot"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white typing-dot"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white typing-dot"></div>
                 </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="absolute bottom-0 w-full pt-4 pb-6 px-5 bg-[#1a1a1a]">
             <div className="bg-[#2a2a2a] w-full rounded-full py-2 px-4 flex items-center shadow-lg border border-[#333333]">
                <textarea 
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="write your question to AI chatbot here"
                  className="flex-1 bg-transparent text-white focus:outline-none placeholder-[#808080] pl-1 text-[13px] overflow-hidden leading-tight mt-1"
                  style={{ height: '20px' }}
                />
                
                <div className="flex items-center gap-3 ml-2">
                   <button className="text-[#a0a0a0] hover:text-white transition-colors">
                     <Mic size={18} />
                   </button>
                   <button 
                     onClick={handleSend}
                     disabled={!input.trim() || isLoading}
                     className="w-8 h-8 flex items-center justify-center rounded-full bg-[#ef3333] text-white disabled:opacity-70 transition-opacity flex-shrink-0"
                   >
                     <Send size={15} className="-ml-0.5 mt-0.5" />
                   </button>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
}

export default App;
