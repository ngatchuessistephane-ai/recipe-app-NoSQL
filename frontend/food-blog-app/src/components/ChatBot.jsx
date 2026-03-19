import axios from "axios"
import { useState } from "react"

export default function ChatBot() {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])

  const sendMessage = async () => {
    const res = await axios.post(
      "http://localhost:5000/ai/chat",
      { message },
      {
        headers: {
          authorization: "bearer " + localStorage.getItem("token")
        }
      }
    )

    setMessages([
      ...messages,
      { user: message },
      { bot: res.data.reply }
    ])
    setMessage("")
  }

  return (
    <div className="chatbot">
      {messages.map((m, i) => (
        <div key={i}>
          {m.user && <p><b>Moi :</b> {m.user}</p>}
          {m.bot && <p><b>Chef IA :</b> {m.bot}</p>}
        </div>
      ))}
      <input value={message} onChange={e => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Envoyer</button>
    </div>
  )
}
