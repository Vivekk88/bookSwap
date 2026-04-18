import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import { Send } from 'lucide-react';
import axios from 'axios'; // 1. Axios import karna zaroori hai

const socket = io.connect("http://localhost:5000");

const Chat = () => {
  const { matchId } = useParams();
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  
  const userProfile = JSON.parse(localStorage.getItem('userProfile'));
  const userId = userProfile?.user?._id;

  useEffect(() => {
    if (!matchId) return;

    // 2. History Load karne ka function
    const fetchMessages = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/books/messages/${matchId}`);
            const formattedMessages = data.map(m => ({
                room: m.matchId,
                author: m.sender,
                text: m.text,
                time: m.time
            }));
            setChatLog(formattedMessages);
        } catch (err) {
            console.error("History load failed", err);
        }
    };

    fetchMessages();

    // 3. Socket Room Join
    socket.emit("join_chat", matchId);

    // 4. Real-time message receiver
    socket.on("receive_message", (data) => {
      setChatLog((prev) => [...prev, data]);
    });

    // Cleanup logic
    return () => {
        socket.off("receive_message");
    };
  }, [matchId]);

  const sendMessage = () => {
    if (message.trim() !== "") {
      const messageData = {
        room: matchId,
        author: userId,
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      socket.emit("send_message", messageData);
      setChatLog((prev) => [...prev, messageData]);
      setMessage("");
    }
  };

  return (
    <div className="pt-24 h-screen bg-primary flex flex-col px-4 pb-6">
      <div className="max-w-2xl w-full mx-auto bg-white rounded-[2.5rem] shadow-xl border border-soft flex flex-col flex-1 overflow-hidden">
        
        <div className="p-6 border-b border-soft bg-white flex items-center gap-4">
          <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white font-bold uppercase">
             {userProfile?.user?.name[0] || "B"}
          </div>
          <h3 className="font-bold text-accent">Book Swap Chat</h3>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-primary/30">
          {chatLog.map((msg, index) => (
            <div key={index} className={`flex ${msg.author === userId ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm ${
                msg.author === userId ? 'bg-brand text-white rounded-tr-none' : 'bg-white text-accent rounded-tl-none'
              }`}>
                <p className="text-sm font-medium">{msg.text}</p>
                <span className={`text-[10px] block mt-1 opacity-70 ${msg.author === userId ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-soft flex gap-2">
          <input 
            type="text" 
            placeholder="Type your message..."
            className="flex-1 p-4 bg-primary rounded-2xl outline-none focus:ring-2 focus:ring-brand/20 transition"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button 
            onClick={sendMessage}
            className="p-4 bg-accent text-white rounded-2xl hover:bg-brand transition shadow-lg shadow-brand/20"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;