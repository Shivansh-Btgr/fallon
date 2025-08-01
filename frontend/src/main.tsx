import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import RegisterPage from "./components/register-page";
import TodoChatPage from "./components/todo-chat-page";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/todo-chat" element={<TodoChatPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
