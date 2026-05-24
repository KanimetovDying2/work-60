import { useEffect, useRef, useState } from "react";
import "./App.css";
import type { Message } from "./types";
import { getMessages } from "./api/getMessages";
import { MessageList } from "./components/MessageList/MessageList";

function App() {
  const lastDateRef = useRef<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getMessages();
      setMessages(data);
    };
    fetchData();
    const id = setInterval(fetchData, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <MessageList messages={messages} />
    </div>
  );
}

export default App;
