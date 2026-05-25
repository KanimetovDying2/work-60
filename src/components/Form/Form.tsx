import { useState } from "react";

export const Form = () => {
  const [form, setForm] = useState({
    author: "",
    message: "",
  });

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new URLSearchParams();
        data.set("author", form.author);
        data.set("message", form.message);

        await fetch("http://146.185.154.90:8000/messages", {
          method: "post",
          body: data,
        });

        setForm({
          author: "",
          message: "",
        });
      }}
    >
      <input
        name="author"
        onChange={(event) => setForm({ ...form, author: event.target.value })}
        value={form.author}
      />
      <input
        name="message"
        onChange={(event) => setForm({ ...form, message: event.target.value })}
        value={form.message}
      />
      <button type="submit">Send</button>
    </form>
  );
};
