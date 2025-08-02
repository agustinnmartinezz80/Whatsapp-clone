import { createContext, useState } from 'react'

export const ChatContext = createContext()

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState({})

    const sendMessage = (contactId, text) => {
        setMessages((prev) => ({
            ...prev,
            [contactId]: [...(prev[contactId] || []), { text, fromMe: true, time: new Date().toLocaleTimeString() }]
        }))
    }

    return (
        <ChatContext.Provider value={{ messages, sendMessage }}>
            {children}
        </ChatContext.Provider>
    )
}
