// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// export default function Navbar({ user, setShowAuth, setUser }) {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     setShowAuth(true);
//     navigate("/");
//   };

//   return (
//     <nav
//       style={{
//         padding: "15px 20px",
//         background: "#0a0a23",
//         color: "white",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center"
//       }}
//     >
//       <Link to="/" style={{ color: "white", textDecoration: "none" }}>
//         <h2>AI ChatBot</h2>
//       </Link>

//       {/* Right Side */}
//       <div>
//         {!user ? (
//           <button
//             onClick={() => setShowAuth(true)}
//             style={{
//               padding: "8px 16px",
//               backgroundColor: "#4CAF50",
//               border: "none",
//               borderRadius: "5px",
//               color: "white",
//               cursor: "pointer",
//             }}
//           >
//             Login
//           </button>
//         ) : (
//           <>
//             <span style={{ marginRight: "15px" }}>
//               Hello, {user.email}
//             </span>
//             <button
//               onClick={logout}
//               style={{
//                 padding: "8px 16px",
//                 backgroundColor: "#E53935",
//                 border: "none",
//                 borderRadius: "5px",
//                 color: "white",
//                 cursor: "pointer",
//               }}
//             >
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }





import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setShowAuth, setUser }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    if (setUser) setUser(null);
    if (setShowAuth) setShowAuth(true);
    navigate("/");
  };

  return (
    <nav className="nav">
      <Link to="/" className="brand">AI ChatBot</Link>
      <div className="nav-right">
        {!user ? (
          <button className="btn" onClick={() => setShowAuth(true)}>Login</button>
        ) : (
          <>
            <span className="user">Hello, {user.email}</span>
            <button className="btn danger" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
