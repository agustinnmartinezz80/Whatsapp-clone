import { useState, useContext } from 'react'
import { ChatContext } from '../context/ChatContext'

export default function MessageForm({ contactId }) {
    const [text, setText] = useState('')
    const { sendMessage } = useContext(ChatContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            sendMessage(contactId, text)
            setText('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="message-form">
            <input
                type="text"
                placeholder="Escribe un mensaje..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Escribe un mensaje"
            />
            <button type="submit"><i class="bi bi-send"></i></button>
        </form>
    )
}
