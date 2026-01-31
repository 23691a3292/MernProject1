// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // export default App


// import { useState } from "react";
// import "./index.css";

// function App() {
//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [meetings, setMeetings] = useState([]);

//   const addMeeting = () => {
//     if (title === "" || date === "" || time === "") {
//       alert("Please fill all fields");
//       return;
//     }

//     const newMeeting = {
//       id: Date.now(),
//       title,
//       date,
//       time,
//     };

//     setMeetings([...meetings, newMeeting]);

//     setTitle("");
//     setDate("");
//     setTime("");
//   };

//   const deleteMeeting = (id) => {
//     setMeetings(meetings.filter((m) => m.id !== id));
//   };

//   return (
//     <div className="container">
//       <h1>📅 Meeting Scheduler</h1>

//       <input
//         type="text"
//         placeholder="Meeting title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <input
//         type="date"
//         value={date}
//         onChange={(e) => setDate(e.target.value)}
//       />

//       <input
//         type="time"
//         value={time}
//         onChange={(e) => setTime(e.target.value)}
//       />

//       <button onClick={addMeeting}>Schedule Meeting</button>

//       <h2>Scheduled Meetings</h2>

//       {meetings.length === 0 ? (
//         <p>No meetings scheduled</p>
//       ) : (
//         meetings.map((m) => (
//           <div className="meeting" key={m.id}>
//             <p><b>{m.title}</b></p>
//             <p>{m.date} at {m.time}</p>
//             <button onClick={() => deleteMeeting(m.id)}>
//               Delete
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Meeting from "./Meeting";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? <Meeting /> : <Navigate to="/login" />
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
