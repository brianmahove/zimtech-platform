import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(process.env.REACT_APP_API_BASE);

export default function Messages() {
  const [chat, setChat] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    socket.on("receive-message", (msg) => setChat((c) => [...c, msg]));
    return () => socket.off("receive-message");
  }, []);
  const send = () => {
    socket.emit("send-message", { text: msg });
    setMsg("");
  };

  return (
    <div>
      {chat.map((m, i) => <div key={i}>{m.text}</div>)}
      <input value={msg} onChange={e => setMsg(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}