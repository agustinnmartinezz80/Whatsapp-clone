import ContactList from "../components/ContactList"

export default function Home() {
    return (
        <div className="app">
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
                    <h3>Selecciona un chat</h3>
                </div>
            </div>
        </div>
    )
}


