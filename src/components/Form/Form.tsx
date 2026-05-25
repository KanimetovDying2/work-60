import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";

type Props = {
  onNewMessage: () => void;
};

export const Form = ({ onNewMessage }: Props) => {
  const [form, setForm] = useState({
    author: "",
    message: "",
  });

  const author = form.author.trim();
  const message = form.message.trim();

  const isDisabled = !author || !message;

  return (
    <Box
      component="form"
      onSubmit={async (e) => {
        e.preventDefault();

        if (isDisabled) return;

        const data = new URLSearchParams();
        data.set("author", author);
        data.set("message", message);

        await fetch("http://146.185.154.90:8000/messages", {
          method: "post",
          body: data,
        });

        onNewMessage();

        setForm({
          author: "",
          message: "",
        });
      }}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        maxWidth: 400,
        margin: "0 auto",
      }}
    >
      <TextField
        label="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
      />
      <TextField
        label="Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
      <Button type="submit" variant="contained" disabled={isDisabled}>
        Send
      </Button>
    </Box>
  );
};
