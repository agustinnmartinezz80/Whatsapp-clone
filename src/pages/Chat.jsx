import { useParams, useNavigate } from "react-router-dom"
import ChatWindow from "../components/ChatWindow"
import MessageForm from "../components/MessageForm"
import ContactList from "../components/ContactList"
import { FaLongArrowAltLeft } from "react-icons/fa";

export default function Chat() {
    const { contactId } = useParams()
    const navigate = useNavigate()

    return (
        <div className="app chat-open">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Chats</h2>
                </div>
                <div className="sidebar-search">
                    <input type="text" placeholder="Buscar o iniciar chat..." />
                </div>
                <ContactList />
            </div>

            <div className="chat-section">
                <div className="chat-header">
                    <button className="back-button" onClick={() => navigate("/")}>
                        <FaLongArrowAltLeft />
                    </button>
                    <h3>Chat con {contactId}</h3>
                </div>
                <ChatWindow contactId={contactId} />
                <MessageForm contactId={contactId} />
            </div>
        </div>
    )
}
