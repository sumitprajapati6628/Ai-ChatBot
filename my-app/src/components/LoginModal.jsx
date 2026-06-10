// import React, { useState } from "react";
// import API, { setAuthHeader } from "../services/api";
// import "./LoginModal.css"; // <-- add CSS

// export default function LoginModal({ onAuth, onClose }) {
//   const [mode, setMode] = useState("login");
//   const [role, setRole] = useState("student");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [err, setErr] = useState("");

//   async function submit(e) {
//     e.preventDefault();
//     setErr("");

//     try {
//       let data;

//       if (mode === "register") {
//         const res = await API.post("/auth/register", {
//           role,
//           email,
//           mobile,
//           password,
//         });
//         data = res.data;
//       } else {
//         const res = await API.post("/auth/login", { email, password });
//         data = res.data;
//       }

//       setAuthHeader(data.token);
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data.user));

//       onAuth(data.user, data.token);
//     } catch (e) {
//       setErr(e.response?.data?.error || "Authentication failed");
//     }
//   }

//   return (
//     <div className="glass-overlay">
//       <div className="glass-card fade-in">
//         <button className="close-btn" onClick={onClose}>
//           ✕
//         </button>

//         <h2 className="title">{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
//         <p className="subtitle">
//           {mode === "login"
//             ? "Login to continue"
//             : "Join us and start your journey"}
//         </p>

//         <form onSubmit={submit} className="form">
//           {mode === "register" && (
//             <>
//               <label className="label">Select Role</label>
//               <select
//                 className="input"
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//               >
//                 <option value="student">Student</option>
//                 <option value="faculty">Faculty</option>
//               </select>

//               <label className="label">Mobile</label>
//               <input
//                 className="input"
//                 placeholder="Enter mobile"
//                 value={mobile}
//                 onChange={(e) => setMobile(e.target.value)}
//               />
//             </>
//           )}

//           <label className="label">Email</label>
//           <input
//             className="input"
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <label className="label">Password</label>
//           <input
//             className="input"
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button className="login-btn" type="submit">
//             {mode === "login" ? "Login" : "Register"}
//           </button>
//         </form>

//         <p className="switch-text">
//           {mode === "login" ? "Don't have an account?" : "Already have an account?"}
//           <span onClick={() => setMode(mode === "login" ? "register" : "login")}>
//             {mode === "login" ? " Create one" : " Login"}
//           </span>
//         </p>

//         {err && <div className="error-box">{err}</div>}
//       </div>
//     </div>
//   );
// }





import React, { useState } from "react";
import API, { setAuthHeader } from "../services/api";
import "./LoginModal.css";

export default function LoginModal({ onAuth, onClose }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      let res;
      if (mode === "register") {
        res = await API.post("/auth/register", { role, email, mobile, password });
      } else {
        res = await API.post("/auth/login", { email, password });
      }
      const data = res.data;
      setAuthHeader(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onAuth(data.user, data.token);
    } catch (e) {
      setErr(e.response?.data?.error || e.message || "Auth failed");
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button className="close" onClick={onClose}>✕</button>
        <h2 className="abhi" >{mode==="login" ? "Login" : "Create account"}</h2>
        <form onSubmit={submit}>
          {mode === "register" && <>
            <label>Role</label>
            <select value={role} onChange={e=>setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>
            <label>Mobile</label>
            <input value={mobile} onChange={e=>setMobile(e.target.value)} required/>
          </>}
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
          <button className="btn primary" type="submit">{mode==="login" ? "Login" : "Register"}</button>
        </form>
        <div  className="switch" onClick={()=>setMode(mode==="login"?"register":"login")}>
          {mode==="login" ? "Create an account" : "Have an account? Login"}
        </div>
        {err && <div className="error">{err}</div>}
      </div>
    </div>
  );
}
