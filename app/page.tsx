"use client";

import { useState, useRef, useEffect } from "react";
import { knowledgeFiles, KnowledgeFile } from "@/lib/knowledge";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<KnowledgeFile>(knowledgeFiles[0]);
  const [editedContent, setEditedContent] = useState<Record<string, string>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [selectedContext, setSelectedContext] = useState<string[]>(["pm-context"]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"view" | "edit">("view");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentContent = editedContent[selectedFile.id] ?? selectedFile.content;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleContext = (id: string) => {
    setSelectedContext(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, selectedFiles: selectedContext }),
      });

      if (!res.ok) throw new Error("API error");
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let content = "";
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        content += decoder.decode(value);
        setMessages(prev => [...prev.slice(0, -1), { role: "assistant", content }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Error al conectar. Verificá tu ANTHROPIC_API_KEY en Vercel." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const suggestions = [
    "¿Cuál es el estado de Office Manager?",
    "Diseñá un experimento para H-A1",
    "Resumí los objetivos de Q2",
    "¿Qué decisiones se tomaron en Q1?",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500&family=Geist+Mono:wght@400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; background: #080808; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }
        .prose-chat p { font-size: 13px; line-height: 1.7; color: #c8c8c8; margin: 0 0 8px; }
        .prose-chat p:last-child { margin-bottom: 0; }
        .prose-chat strong { color: #e8e8e8; font-weight: 500; }
        .prose-chat h1,.prose-chat h2,.prose-chat h3 { color: #e8e8e8; font-weight: 500; font-size: 13px; margin: 12px 0 6px; }
        .prose-chat ul,.prose-chat ol { padding-left: 16px; margin: 6px 0; }
        .prose-chat li { font-size: 13px; color: #c8c8c8; line-height: 1.6; margin: 2px 0; }
        .prose-chat code { font-family: 'Geist Mono', monospace; font-size: 11px; background: #1a1a1a; color: #a0a0a0; padding: 1px 5px; border-radius: 3px; }
        .prose-chat hr { border: none; border-top: 1px solid #1e1e1e; margin: 12px 0; }
        .knowledge-prose p { font-size: 12px; line-height: 1.7; color: #666; margin: 0 0 6px; }
        .knowledge-prose p:last-child { margin-bottom: 0; }
        .knowledge-prose strong { color: #999; font-weight: 500; }
        .knowledge-prose h1 { font-size: 13px; font-weight: 500; color: #ccc; margin: 0 0 12px; }
        .knowledge-prose h2 { font-size: 11px; font-weight: 500; color: #888; text-transform: uppercase; letter-spacing: 0.08em; margin: 16px 0 8px; }
        .knowledge-prose ul { padding-left: 14px; margin: 4px 0; }
        .knowledge-prose li { font-size: 12px; color: #666; line-height: 1.6; margin: 2px 0; }
        .knowledge-prose hr { border: none; border-top: 1px solid #1a1a1a; margin: 14px 0; }
        .msg-in { animation: fadeUp 0.2s ease; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .dot { width: 5px; height: 5px; background: #444; border-radius: 50%; animation: pulse 1.4s ease-in-out infinite; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes pulse { 0%,80%,100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1); } }
        textarea:focus { outline: none; }
        .file-btn { transition: background 0.15s; }
        .file-btn:hover { background: #111 !important; }
        .file-btn.active { background: #111 !important; }
        .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 40; backdrop-filter: blur(2px); }
        .sidebar { position: fixed; left: 0; top: 0; bottom: 0; width: 340px; background: #0c0c0c; border-right: 1px solid #1a1a1a; z-index: 50; display: flex; flex-direction: column; transition: transform 0.25s ease; }
        input[type=checkbox] { accent-color: #444; width: 13px; height: 13px; cursor: pointer; flex-shrink: 0; }
        .send-btn { transition: opacity 0.15s, background 0.15s; }
        .send-btn:hover:not(:disabled) { background: #222 !important; }
        .tag { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; background: #111; border: 1px solid #1e1e1e; border-radius: 100px; font-size: 11px; color: #666; }
        .suggestion-btn { transition: all 0.15s; }
        .suggestion-btn:hover { background: #111 !important; border-color: #2a2a2a !important; color: #999 !important; }
      `}</style>

      <div style={{ height: "100vh", background: "#080808", display: "flex", flexDirection: "column", fontFamily: "'Geist', -apple-system, sans-serif" }}>

        {/* Header */}
        <div style={{ borderBottom: "1px solid #141414", padding: "0 20px", height: 48, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 22, height: 22, background: "#fff", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#000" }}>D</span>
            </div>
            <span style={{ fontSize: 13, color: "#555", fontWeight: 400, letterSpacing: "0.01em" }}>PM OS</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {selectedContext.length > 0 && (
              <span style={{ fontSize: 11, color: "#444" }}>{selectedContext.length} archivos activos</span>
            )}
            <button
              onClick={() => setSidebarOpen(true)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", background: "#111", border: "1px solid #1e1e1e", borderRadius: 6, cursor: "pointer", fontSize: 12, color: "#888" }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              Knowledge
            </button>
          </div>
        </div>

        {/* Sidebar overlay */}
        {sidebarOpen && (
          <>
            <div className="overlay" onClick={() => setSidebarOpen(false)} />
            <div className="sidebar">
              <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #141414", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                <span style={{ fontSize: 12, color: "#555", letterSpacing: "0.06em", textTransform: "uppercase" }}>Knowledge</span>
                <button onClick={() => setSidebarOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#444", padding: 2 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>

              {/* File list */}
              <div style={{ padding: "8px", borderBottom: "1px solid #141414", flexShrink: 0 }}>
                {knowledgeFiles.map(file => (
                  <button key={file.id} className={`file-btn ${selectedFile.id === file.id ? "active" : ""}`}
                    onClick={() => { setSelectedFile(file); setActiveTab("view"); setIsEditing(false); }}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: selectedFile.id === file.id ? "#111" : "transparent", border: "none", borderRadius: 6, cursor: "pointer", textAlign: "left" }}>
                    <span style={{ fontSize: 15, lineHeight: 1, flexShrink: 0 }}>{file.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: selectedFile.id === file.id ? "#ccc" : "#666", fontWeight: 400 }}>{file.title}</div>
                    </div>
                    <input type="checkbox" checked={selectedContext.includes(file.id)}
                      onChange={e => { e.stopPropagation(); toggleContext(file.id); }}
                      onClick={e => e.stopPropagation()} />
                  </button>
                ))}
              </div>

              {/* File viewer */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ padding: "10px 16px", borderBottom: "1px solid #141414", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                  <span style={{ fontSize: 11, color: "#333", fontFamily: "'Geist Mono', monospace" }}>{selectedFile.id}.md</span>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button onClick={() => setActiveTab("view")}
                      style={{ fontSize: 11, padding: "3px 8px", background: activeTab === "view" ? "#1e1e1e" : "transparent", border: "none", borderRadius: 4, cursor: "pointer", color: activeTab === "view" ? "#888" : "#444" }}>Ver</button>
                    <button onClick={() => setActiveTab("edit")}
                      style={{ fontSize: 11, padding: "3px 8px", background: activeTab === "edit" ? "#1e1e1e" : "transparent", border: "none", borderRadius: 4, cursor: "pointer", color: activeTab === "edit" ? "#888" : "#444" }}>Editar</button>
                  </div>
                </div>
                <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
                  {activeTab === "edit" ? (
                    <textarea value={currentContent}
                      onChange={e => setEditedContent(prev => ({ ...prev, [selectedFile.id]: e.target.value }))}
                      style={{ width: "100%", height: "100%", background: "transparent", border: "none", color: "#555", fontSize: 12, fontFamily: "'Geist Mono', monospace", lineHeight: 1.7, resize: "none", outline: "none" }}
                      spellCheck={false} />
                  ) : (
                    <div className="knowledge-prose">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{currentContent}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Chat area */}
        <div style={{ flex: 1, overflow: "auto", padding: "0 20px" }}>
          <div style={{ maxWidth: 680, margin: "0 auto", paddingTop: 32, paddingBottom: 24 }}>

            {messages.length === 0 ? (
              <div style={{ paddingTop: 80, display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 22, color: "#333", fontWeight: 300, marginBottom: 8, letterSpacing: "-0.02em" }}>¿En qué trabajamos hoy?</p>
                  <p style={{ fontSize: 13, color: "#333" }}>
                    {selectedContext.length === 0
                      ? "Abrí el Knowledge para seleccionar contexto"
                      : `${selectedContext.length} archivo${selectedContext.length > 1 ? "s" : ""} cargado${selectedContext.length > 1 ? "s" : ""}`}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 500 }}>
                  {suggestions.map(s => (
                    <button key={s} className="suggestion-btn" onClick={() => setInput(s)}
                      style={{ padding: "7px 14px", background: "transparent", border: "1px solid #1a1a1a", borderRadius: 100, cursor: "pointer", fontSize: 12, color: "#555", whiteSpace: "nowrap" }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {messages.map((msg, i) => (
                  <div key={i} className="msg-in" style={{ display: "flex", gap: 12, justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                    {msg.role === "assistant" && (
                      <div style={{ width: 24, height: 24, background: "#fff", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: "#000" }}>D</span>
                      </div>
                    )}
                    <div style={{
                      maxWidth: "80%",
                      padding: msg.role === "user" ? "9px 14px" : "10px 0 0",
                      background: msg.role === "user" ? "#111" : "transparent",
                      border: msg.role === "user" ? "1px solid #1e1e1e" : "none",
                      borderRadius: msg.role === "user" ? 12 : 0,
                    }}>
                      {msg.role === "user" ? (
                        <span style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>{msg.content}</span>
                      ) : (
                        <div className="prose-chat">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="msg-in" style={{ display: "flex", gap: 12 }}>
                    <div style={{ width: 24, height: 24, background: "#fff", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#000" }}>D</span>
                    </div>
                    <div style={{ display: "flex", gap: 4, alignItems: "center", paddingTop: 10 }}>
                      <div className="dot" /><div className="dot" /><div className="dot" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div style={{ borderTop: "1px solid #0e0e0e", padding: "14px 20px 18px", flexShrink: 0 }}>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            {selectedContext.length > 0 && (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                {selectedContext.map(id => {
                  const f = knowledgeFiles.find(x => x.id === id);
                  return f ? <span key={id} className="tag">{f.emoji} {f.title}</span> : null;
                })}
              </div>
            )}
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end", background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 12, padding: "10px 12px" }}>
              <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
                placeholder="Escribí tu pregunta..." rows={1}
                style={{ flex: 1, background: "transparent", border: "none", color: "#ccc", fontSize: 13, resize: "none", lineHeight: 1.6, minHeight: 22, maxHeight: 120, fontFamily: "'Geist', sans-serif", outline: "none" }}
                onInput={e => { const t = e.target as HTMLTextAreaElement; t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 120) + "px"; }} />
              <button className="send-btn" onClick={sendMessage} disabled={isLoading || !input.trim()}
                style={{ width: 30, height: 30, background: input.trim() ? "#1e1e1e" : "transparent", border: "1px solid " + (input.trim() ? "#2a2a2a" : "#141414"), borderRadius: 7, cursor: input.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, opacity: input.trim() ? 1 : 0.3, transition: "all 0.15s" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>
                </svg>
              </button>
            </div>
            <p style={{ fontSize: 10, color: "#252525", marginTop: 8, textAlign: "center", letterSpacing: "0.02em" }}>Enter para enviar · Shift+Enter para nueva línea</p>
          </div>
        </div>
      </div>
    </>
  );
}
