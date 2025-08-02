import { useContext } from 'react'
import { ChatContext } from '../context/ChatContext'

export default function ChatWindow({ contactId }) {
    const { messages } = useContext(ChatContext)
    const chatMessages = messages[contactId] || []

    return (
        <div className="chat-window">
            {chatMessages.map((msg, index) => (
                <div key={index} className={`message ${msg.fromMe ? 'me' : 'them'}`}>
                    <p>{msg.text}</p>
                    <span>{msg.time}</span>
                </div>
            ))}
        </div>
    )
}
