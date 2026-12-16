import { useState } from "react";
import { askAI } from "../api/api";

function Chatbot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi! Tell me what you feel like, for example: vegan dessert under $10" },
    ]);

    function addMessage(from, text) {
        setMessages((prev) => [...prev, { from, text }]);
    }

    async function handleSend(e) {
        e.preventDefault();
        addMessage("you", input);
        setInput("");
        try {
            const data = await askAI(input);
            addMessage("bot", data.reply);
        } catch (err) {
            addMessage("bot", err.message);
        }
    }

    if (!open) {
        return <button className="chat-toggle" onClick={() => setOpen(true)}>💬 Chat</button>;
    }

    return (
        <div className="chat-window">
            <button onClick={() => setOpen(false)}>✖</button>
            <div className="chat-messages">
                {messages.map((m, i) => (
                    <p key={i}><b>{m.from === "bot" ? "🤖" : "You"}:</b> {m.text}</p>
                ))}
            </div>
            <form onSubmit={handleSend}>
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask something..." required />
                <button type="submit">Send</button>
            </form>
        </div>
    );
}

export default Chatbot;