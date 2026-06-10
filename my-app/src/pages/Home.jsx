// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";
// import FileUploader from "../components/FileUploader";

// export default function Home({ user, setShowAuth }) {
//   const [convs, setConvs] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     async function load() {
//       try {
//         const token = localStorage.getItem("token");
//         const { data } = await API.get("/chat", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setConvs(data.conversations || []);
//       } catch (err) {
//         console.error(err);
//         if (err.response?.status === 401) {
//           setShowAuth(true);
//         }
//       }
//     }
//     load();
//   }, [setShowAuth]); 

//   async function newChat() {
//     try {
//       const token = localStorage.getItem("token");
//       const { data } = await API.post(
//         "/chat",
//         { title: "New Chat" },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       navigate(`/chat/${data.conversationId}`);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   return (
//     <div className="page home">
//       <header className="topbar">
//         <h1>AI Chat</h1>
//         <div>Hi, {user?.email}</div>
//       </header>

//       <main className="home-content">
//         <aside className="sidebar">
//           <button className="btn" onClick={newChat}>+ New Chat</button>

//           <div className="conv-list">
//             <h3>Recent Chats</h3>
//             {convs.length === 0 && <div>No chats yet</div>}
//             {convs.map((c) => (
//               <div
//                 key={c.id}
//                 className="conv-item"
//                 onClick={() => navigate(`/chat/${c.id}`)}
//               >
//                 <div className="conv-title">{c.title || "Untitled"}</div>
//                 <div className="conv-time">
//                   {new Date(c.updated_at).toLocaleString()}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </aside>

//         <section className="panel">
//           <FileUploader />
//           <div className="help">
//             <h3>How to use</h3>
//             <p>Upload PDFs, images, or add links. The chatbot will analyze them.</p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }








import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import FileUploader from "../components/FileUploader";

export default function Home({ user, setShowAuth }) {
  const [convs, setConvs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");
        const { data } = await API.get("/chat", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setConvs(data.conversations || []);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          if (setShowAuth) setShowAuth(true);
        }
      }
    }
    load();
  }, [setShowAuth]);

  async function newChat() {
    try {
      const token = localStorage.getItem("token");
      const { data } = await API.post("/chat", { title: "New Chat" }, { headers: { Authorization: `Bearer ${token}` } });
      navigate(`/chat/${data.conversationId}`);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="page home">
      <header className="topbar">
        <h1>AI Chat</h1>
        <div>Hi, {user?.email}</div>
      </header>

      <main className="home-content">
        <aside className="sidebar">
          <button className="btn" onClick={newChat}>+ New Chat</button>
          <div className="conv-list">
            <h3>Recent Chats</h3>
            {convs.length === 0 && <div>No chats yet</div>}
            {convs.map(c => (
              <div key={c.id} className="conv-item" onClick={()=>navigate(`/chat/${c.id}`)}>
                <div className="conv-title">{c.title||"Untitled"}</div>
                <div className="conv-time">{new Date(c.updated_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </aside>

        <section className="panel">
          <FileUploader />
          <div className="help">
            <h3>How to use</h3>
            <p>Upload docs; ask questions. Bot uses your docs first, then AI fallback.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
