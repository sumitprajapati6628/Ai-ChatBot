// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import "./ChatPage.css";
// import { FiTrash2, FiSend, FiXCircle} from "react-icons/fi";
// import API from "../services/api";

// export default function ChatPage({ user }) {
//   const { id } = useParams();
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [sending, setSending] = useState(false);
//   const messagesEndRef = useRef(null);
//   const streamAbortRef = useRef(null);

//   // Auto scroll to bottom
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   useEffect(() => {
//     async function load() {
//       try {
//         const token = localStorage.getItem("token");
//         const { data } = await API.get(`/chat/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setMessages(data.messages || []);
//       } catch (err) {
//         console.error(err);
//       }
//     }
//     load();
//   }, [id]);

//   // STREAMING SEND FUNCTION
//   async function send() {
//     if (!input.trim() || sending) return;
//     setSending(true);

//     const content = input.trim();
//     setInput("");
//     setMessages((m) => [...m, { sender: "user", content }]);
//     setLoading(true);

//     try {
//       const token = localStorage.getItem("token");
//       const controller = new AbortController();
//       streamAbortRef.current = controller;

//       const res = await fetch(
//         `${process.env.REACT_APP_API_URL || "http://localhost:5000/api"}/chat/${id}/stream`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({ content }),
//           signal: controller.signal,
//         }
//       );

//       if (!res.ok) {
//         const fallback = await res.json();
//         setMessages((m) => [
//           ...m,
//           { sender: "bot", content: fallback.reply || "Error getting reply" },
//         ]);
//       } else {
//         const reader = res.body.getReader();
//         const decoder = new TextDecoder("utf-8");
//         let done = false;
//         let botChunk = "";

//         setMessages((m) => [...m, { sender: "bot", content: "" }]);

//         while (!done) {
//           const result = await reader.read();
//           done = result.done;
//           if (result.value) {
//             const text = decoder.decode(result.value);
//             botChunk += text;

//             // eslint-disable-next-line no-loop-func
//             setMessages((prev) => {
//               const last = prev[prev.length - 1];
//               if (last && last.sender === "bot") {
//                 const copy = prev.slice(0, prev.length - 1);
//                 copy.push({ sender: "bot", content: botChunk });
//                 return copy;
//               } else {
//                 return [...prev, { sender: "bot", content: botChunk }];
//               }
//             });
//           }
//         }
//       }
//     } catch (err) {
//       console.error("Send Error:", err);
//       setMessages((m) => [
//         ...m,
//         { sender: "bot", content: "Error getting reply" },
//       ]);
//     } finally {
//       setLoading(false);
//       setSending(false);
//       streamAbortRef.current = null;
//     }
//   }

//   // CLEAR UI ONLY
//   function clearUI() {
//     setMessages([]);
//   }

//   // CLEAR CHAT FROM DB
//   async function clearChatBackend() {
//     if (!window.confirm("Clear entire conversation? This cannot be undone.")) return;

//     try {
//       const token = localStorage.getItem("token");
//       await API.delete(`/chat/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setMessages([]);
//       alert("Chat cleared successfully!");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to clear chat");
//     }
//   }

//   return (
//     <div className="chat-page-container">

//       {/* HEADER */}
//       <header className="chat-header">
//         <h2>Chat #{id}</h2>

//         <div className="header-buttons">
//           <button className="btn-secondary" onClick={clearUI}>
//             <FiXCircle size={18} /> Clear UI
//           </button>

          
//         </div>
//       </header>

//       {/* MESSAGES */}
//       <div className="messages-area">
//         {messages.map((m, i) => (
//           <div key={i} className={`bubble ${m.sender}`}>
//             <div className="bubble-content">{m.content}</div>
//           </div>
//         ))}

//         {loading && (
//           <div className="bubble bot typing">
//             <div className="typing-dots">
//               <span></span><span></span><span></span>
//             </div>
//           </div>
//         )}

//         <div ref={messagesEndRef} />
//       </div>

//       {/* INPUT BAR */}
//       <div className="input-bar">
//         <textarea
//           className="chat-input"
//           placeholder="Type a message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault();
//               send();
//             }
//           }}
//           rows={1}
//         />

//         <button className="send-btn" onClick={send} disabled={sending}>
//           <FiSend size={20} />
//         </button>
//       </div>
//     </div>
//   );
// }







import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

export default function ChatPage({ user }) {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(()=> {
    async function load() {
      try {
        const token = localStorage.getItem("token");
        const { data } = await API.get(`/chat/${id}/messages`, { headers: { Authorization: `Bearer ${token}` } });
        setMessages(data.messages || []);
      } catch (err) { console.error(err); }
    }
    load();
  }, [id]);

  async function send() {
    if (!input.trim()) return;
    const content = input.trim();
    setInput("");
    setMessages(m => [...m, { sender:"user", content }]);
    setLoading(true);
    try {
      // call streaming endpoint
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/chat/${id}/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content })
      });
      if (!res.ok) {
        const err = await res.json();
        setMessages(m => [...m, { sender:"bot", content: err.error || "Server error" }]);
        setLoading(false);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let botText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        botText += decoder.decode(value, { stream: true });
        // update last bot message partial
        setMessages(m => {const withoutLastBot = m.filter((_,i)=>i!==m.length-1);return [...withoutLastBot, { sender: "bot", content: botText }]; });
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setMessages(m => [...m, { sender:"bot", content: "Error getting reply" }]);
      setLoading(false);
    }
  }

  return (
    <div className="chat-page">
      <div className="messages">
        {messages.map((m,i)=>(
          <div key={i} className={`msg ${m.sender==="user"?"user":"bot"}`}>{m.content}</div>
        ))}
        {loading && <div className="msg bot">Bot is thinking...</div>}
      </div>

      <div className="composer">
        <textarea style={{width: "95%" , height: "40px"}} value={input} onChange={e=>setInput(e.target.value)} rows={2}/>
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
