import { useEffect, useRef, useState } from "react";
import "./App.css";
import type { Message } from "./types";
import { getMessages } from "./api/getMessages";
import { MessageList } from "./components/MessageList/MessageList";
import { Form } from "./components/Form/Form";

function App() {
  const lastDateRef = useRef<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const fetchData = async () => {
    const data = await getMessages(lastDateRef.current);

    if (data.length === 0) return;
    const lastMsg = data[data.length - 1];
    lastDateRef.current = lastMsg.datetime;

    setMessages((prev) => {
      const existingIds = new Set(prev.map((m) => m._id));
      const filtered = data.filter((m) => !existingIds.has(m._id));
      return [...prev, ...filtered];
    });
  };

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <MessageList messages={messages} />
      <Form onNewMessage={fetchData} />
    </div>
  );
}

export default App;
