// import React, { useEffect, useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import ChatPage from "./pages/ChatPage";
// import LoginModal from "./components/LoginModal";
// import Navbar from "./components/Navbar";
// import { setAuthHeader } from "./services/api";

// function AppWrapper() {
//   const [user, setUser] = useState(null);
//   const [showAuth, setShowAuth] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const userData = localStorage.getItem("user");

//     if (token && userData) {
//       setAuthHeader(token);
//       setUser(JSON.parse(userData));
//     } else {
//       setShowAuth(true);
//     }
//   }, []);

//   const handleAuth = (userObj, token) => {
//     localStorage.setItem("token", token);
//     localStorage.setItem("user", JSON.stringify(userObj));
//     setAuthHeader(token);
//     setUser(userObj);
//     setShowAuth(false); 
//   };

//   return (
//     <BrowserRouter>
//       <Navbar user={user} setUser={setUser} setShowAuth={setShowAuth} />

//       {!user && showAuth && (
//         <LoginModal onAuth={handleAuth} onClose={() => setShowAuth(false)} />
//       )}

//       {user && (
//         <Routes>
//           <Route path="/" element={<Home user={user} />} />
//           <Route path="/chat/:id" element={<ChatPage user={user} />} />
//         </Routes>
//       )}
//     </BrowserRouter>
//   );
// }

// export default function App() {
//   return <AppWrapper />;
// }






// import React, { useEffect, useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import ChatPage from "./pages/ChatPage";
// import LoginModal from "./components/LoginModal";
// import Navbar from "./components/Navbar";
// import { setAuthHeader } from "./services/api";

// function AppWrapper() {
//   const [user, setUser] = useState(null);
//   const [showAuth, setShowAuth] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const userData = localStorage.getItem("user");

//     if (token && userData) {
//       setAuthHeader(token);
//       setUser(JSON.parse(userData));
//     } else {
//       setShowAuth(true);
//     }
//   }, []);

//   const handleAuth = (userObj, token) => {
//     localStorage.setItem("token", token);
//     localStorage.setItem("user", JSON.stringify(userObj));

//     setAuthHeader(token);
//     setUser(userObj);
//     setShowAuth(false);
//   };

//   return (
//     <BrowserRouter>
//       <Navbar 
//         user={user}
//         setUser={setUser}
//         setShowAuth={setShowAuth}  // <--- PASSING FIXED
//       />

//       {!user && showAuth && (
//         <LoginModal 
//           onAuth={handleAuth}
//           onClose={() => setShowAuth(false)} 
//         />
//       )}

//       {user && (
//         <Routes>
//           <Route path="/"  element={<Home user={user} setShowAuth={setShowAuth} />}/>
//           <Route path="/chat/:id" element={<ChatPage user={user} />} />
//         </Routes>
//       )}
//     </BrowserRouter>
//   );
// }

// export default function App() {
//   return <AppWrapper />;
// }




import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import LoginModal from "./components/LoginModal";
import Navbar from "./components/Navbar";
import { setAuthHeader } from "./services/api";

function AppWrapper() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setAuthHeader(token);
      setUser(JSON.parse(userData));
    } else {
      setShowAuth(true);
    }
  }, []);

  const handleAuth = (userObj, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userObj));
    setAuthHeader(token);
    setUser(userObj);
    setShowAuth(false);
  };

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} setShowAuth={setShowAuth} />
      {!user && showAuth && <LoginModal onAuth={handleAuth} onClose={() => setShowAuth(false)} />}
      {user && (
        <Routes>
          <Route path="/" element={<Home user={user} setShowAuth={setShowAuth} />} />
          <Route path="/chat/:id" element={<ChatPage user={user} />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default function App() { return <AppWrapper />; }
