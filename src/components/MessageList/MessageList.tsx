import type { Message } from "../../types";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useEffect, useRef } from "react";

type Props = {
  messages: Message[];
};

export const MessageList = ({ messages }: Props) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        maxWidth: 600,
        margin: "20px auto",
      }}
    >
      {messages.map((msg) => (
        <Paper
          key={msg._id}
          elevation={3}
          sx={{
            padding: 2,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          <Typography variant="subtitle2" color="primary">
            {msg.author}
          </Typography>

          <Typography variant="body1">{msg.message}</Typography>

          <Typography variant="caption" color="text.secondary">
            {new Date(msg.datetime).toLocaleString()}
          </Typography>
        </Paper>
      ))}
      <div ref={bottomRef} />
    </Box>
  );
};
