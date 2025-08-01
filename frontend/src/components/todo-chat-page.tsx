import { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setTodos([...todos, input.trim()]);
      setInput("");
    }
  };

  const removeTodo = (idx: number) => {
    setTodos(todos.filter((_, i) => i !== idx));
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4">Todo List</h2>
      <form onSubmit={addTodo} className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a todo..."
          className="border px-2 py-1 rounded w-full"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-1 rounded">Add</button>
      </form>
      <ul className="list-disc pl-5">
        {todos.map((todo, idx) => (
          <li key={idx} className="flex items-center justify-between">
            <span>{todo}</span>
            <button
              type="button"
              className="ml-2 text-xs text-red-500 hover:underline"
              onClick={() => removeTodo(idx)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChatBox() {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input.trim() }]);
    setLoading(true);
    setError("");
    const question = input.trim();
    setInput("");
    try {
      const token = localStorage.getItem("access_token");
      const res = await fetch("http://localhost:8000/api/users/ask-llm/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : ""
        },
        body: JSON.stringify({ question })
      });
      if (!res.ok) throw new Error("Failed to get answer");
      const data = await res.json();
      setMessages(msgs => [...msgs, { role: "llm", text: data.answer }]);
    } catch (err: any) {
      setError(err.message || "Error contacting LLM");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Chat with LLM</h2>
      <div className="border rounded p-4 mb-4 h-64 overflow-y-auto bg-gray-50">
        {messages.length === 0 && (
          <div className="text-gray-400 text-center mt-16">Start the conversation by asking a question!</div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.role === "user" ? "text-right mb-2" : "text-left mb-2"}>
            <div className={msg.role === "user" ? "inline-block bg-blue-100 text-blue-800 px-3 py-2 rounded-lg" : "inline-block bg-green-100 text-green-800 px-3 py-2 rounded-lg"}>
              <span className="font-semibold mr-2">{msg.role === "user" ? "You" : "LLM"}</span>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-center text-gray-500">LLM is thinking...</div>
        )}
        {error && (
          <div className="text-center text-red-500 text-sm mt-2">{error}</div>
        )}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask something..."
          className="border px-2 py-1 rounded w-full"
          disabled={loading}
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-1 rounded" disabled={loading}>
          Send
        </button>
      </form>
    </div>
  );
}

export default function TodoChatPage() {
  return (
    <div className="max-w-xl mx-auto py-10">
      <TodoList />
      <ChatBox />
    </div>
  );
}
