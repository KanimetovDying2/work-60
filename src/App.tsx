import { useEffect, useRef, useState } from "react";
import "./App.css";
import type { Message } from "./types";
import { getMessages } from "./api/getMessages";
import { MessageList } from "./components/MessageList/MessageList";
import { Form } from "./components/Form/Form";

function App() {
  const lastDateRef = useRef<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getMessages(lastDateRef.current);

      if (data.length === 0) return;
      const lastMsg = data[data.length - 1];
      lastDateRef.current = lastMsg.datetime;

      setMessages((prev) => [...prev, ...data]);
    };

    fetchData();
    const id = setInterval(fetchData, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <MessageList messages={messages} />
      <Form/>
    </div>
  );
}

export default App;
