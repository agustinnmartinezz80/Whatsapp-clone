import { Link } from "react-router-dom"

const contacts = [
    { id: "Messi", name: "Messi", image: "https://media.losandes.com.ar/p/912493b61a580bb83ae5325a7cb5c654/adjuntos/368/imagenes/100/611/0100611443/1000x0/smart/lionel-messi-la-copa-del-mundo-2022-foto-alfieri.jpg" },
    { id: "Neymar", name: "Neymar", image: "https://upload.wikimedia.org/wikipedia/commons/8/83/Bra-Cos_%281%29_%28cropped%29.jpg" },
    { id: "Di Maria", name: "Di Maria", image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/NIG-ARG_%285%29.jpg" },
]

export default function ContactList() {
    return (
        <div className="contacts">
            {contacts.map((c) => (
                <Link to={`/chat/${c.id}`} key={c.id} className="contact">
                    <img src={c.image} alt={c.name} />
                    <span>{c.name}</span>
                </Link>
            ))}
        </div>
    )
}
