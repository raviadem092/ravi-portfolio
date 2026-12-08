"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Bot, LoaderCircle, Send, X } from "lucide-react";
import { site } from "@/content/site";

type ChatMessage = { role: "assistant" | "user"; text: string };

const suggestions = ["What does Ravi work on?", "Tell me about Ask Ravi"];

export function AskRaviWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I’m Ask Ravi. Ask me about Ravi’s projects, experience or skills.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const apiUrl = process.env.NEXT_PUBLIC_ASK_RAVI_API_URL?.replace(/\/$/, "");

  async function sendMessage(event?: FormEvent<HTMLFormElement>, prompt = input) {
    event?.preventDefault();
    const message = prompt.trim();
    if (!message || loading) return;
    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    if (!apiUrl) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: "The chat service URL hasn’t been configured yet. You can explore the Ask Ravi project on GitHub in the meantime.",
        },
      ]);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!response.ok) throw new Error("Chat request failed");
      const result: { answer?: string } = await response.json();
      setMessages((current) => [
        ...current,
        { role: "assistant", text: result.answer || "I couldn’t find an answer to that." },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", text: "I couldn’t reach the chat service. Please try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ask-ravi-dock">
      {open && (
        <section className="ask-ravi-panel" aria-label="Ask Ravi chat">
          <header className="ask-ravi-header">
            <span className="ask-ravi-avatar"><Bot size={19} aria-hidden="true" /></span>
            <span><strong>Ask Ravi</strong><small>Portfolio assistant</small></span>
            <button className="ask-ravi-close" type="button" onClick={() => setOpen(false)} aria-label="Close Ask Ravi"><X size={18} /></button>
          </header>
          <div className="ask-ravi-messages" aria-live="polite">
            {messages.map((item, index) => (
              <p className={`chat-message chat-${item.role}`} key={`${index}-${item.role}`}>{item.text}</p>
            ))}
            {loading && <p className="chat-message chat-assistant"><LoaderCircle className="chat-spinner" size={16} /> Thinking…</p>}
          </div>
          {messages.length === 1 && (
            <div className="ask-ravi-suggestions">
              {suggestions.map((question) => (
                <button key={question} type="button" onClick={() => void sendMessage(undefined, question)}>{question}</button>
              ))}
            </div>
          )}
          <form className="ask-ravi-form" onSubmit={(event) => void sendMessage(event)}>
            <input aria-label="Ask a question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me anything…" />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || loading}><Send size={16} /></button>
          </form>
          <a className="ask-ravi-repo" href={site.repositoryUrl} target="_blank" rel="noreferrer">About this agent <ArrowUpRight size={13} /></a>
        </section>
      )}
      <button className="ask-ravi-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? <X size={18} /> : <Bot size={19} />}<span>{open ? "Close" : "Ask Ravi"}</span>
      </button>
    </div>
  );
}
