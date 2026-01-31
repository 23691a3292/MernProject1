import { useState } from "react";

function Meeting() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [meetings, setMeetings] = useState([]);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  };

  const addMeeting = () => {
    if (!title || !date || !time) {
      alert("Fill all fields");
      return;
    }

    setMeetings([
      ...meetings,
      { id: Date.now(), title, date, time },
    ]);

    setTitle("");
    setDate("");
    setTime("");
  };

  return (
    <div className="container">
      <h1>Meeting Scheduler</h1>

      <button onClick={logout}>Logout</button>

      <input
        placeholder="Meeting title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={addMeeting}>Add Meeting</button>

      {meetings.map((m) => (
        <div className="meeting" key={m.id}>
          <p>{m.title}</p>
          <p>{m.date} - {m.time}</p>
        </div>
      ))}
    </div>
  );
}

export default Meeting;


