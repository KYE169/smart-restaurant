import { useState } from "react";
import chatData from "../ai/chatData";

function Chatbot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi! Ask me about specials, vegetarian or gluten-free food, desserts or your last order." },
    ]);

    function handleSend(e) {
        e.preventDefault();
        const match = chatData.find((d) => input.toLowerCase().includes(d.keyword));
        const reply = match ? match.answer : "Sorry, I don't know that one yet.";
        setMessages([...messages, { from: "you", text: input }, { from: "bot", text: reply }]);
        setInput("");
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