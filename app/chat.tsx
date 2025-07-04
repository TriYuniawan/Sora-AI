"use client";
import { useState, useRef, useEffect, useCallback } from "react";

export default function Chatai() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; content: string | string[] }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const ask = useCallback(async () => {
    if (!question.trim() || loading) return;

    const userMessage = { role: "user" as const, content: question.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage.content }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            data.answer && Array.isArray(data.answer)
              ? data.answer
              : ["Sorry, I couldn't get an answer."],
        },
      ]);
    } catch (err: unknown) {
      console.error(err);

      const message = err instanceof Error ? err.message : "Server error";

      setMessages((prev) => [
        ...prev,
        { role: "ai", content: [`Error: ${message}`] },
      ]);
    } finally {
      setLoading(false);
    }
  }, [question, loading]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !loading && question.trim()) ask();
    },
    [question, loading, ask]
  );

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl flex flex-col h-[85vh] overflow-hidden">
        <header className="text-xl font-bold text-white bg-blue-700 px-6 py-4">
          ZORA AI
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-100">
          {messages.length === 0 && !loading && (
            <p className="text-gray-500 text-center py-20">
              Start the conversation by typing below...
            </p>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-[100%] px-4 py-3 text-sm break-words ${
                msg.role === "user"
                  ? "self-end bg-blue-600 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl text-end"
                  : "self-start bg-gray-200 text-gray-800 rounded-tr-2xl rounded-tl-2xl rounded-br-2xl"
              }`}
            >
              {Array.isArray(msg.content) ? (
                msg.content.map((para, pIdx) => (
                  <p key={pIdx} className="mb-2">
                    {para}
                  </p>
                ))
              ) : (
                <p>{msg.content}</p>
              )}
            </div>
          ))}

          {loading && (
            <div className="self-start px-4 py-3 rounded-2xl bg-gray-300 text-gray-700 animate-pulse">
              AI is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t p-4 bg-white flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              loading
                ? "Please wait for the AI to respond..."
                : "Type your message..."
            }
            onKeyDown={handleKeyDown}
            disabled={loading}
            className="flex-grow border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
          <button
            onClick={ask}
            disabled={loading || !question.trim()}
            className="bg-blue-600 text-white px-6 py-2 rounded-full disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
