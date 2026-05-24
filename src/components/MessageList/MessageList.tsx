import type { Message } from "../../types";

type Props = {
  messages: Message[];
};

export const MessageList = ({ messages }: Props) => {
  return (
    <div>
      {messages.map((msg) => (
        <div key={msg._id}>
          <div>{msg.author}</div>
          <div>{msg.message}</div>
          <div>{msg.datetime}</div>
        </div>
      ))}
    </div>
  );
};
