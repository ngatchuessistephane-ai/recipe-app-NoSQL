import React, { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import profileImg from '../assets/profile.png'
import '../styles/RecipeDetails.css'
import axios from 'axios'

export default function RecipeDetails() {
  const recipe = useLoaderData()

  const [question, setQuestion] = useState("")
  const [chat, setChat] = useState([])
  const [loading, setLoading] = useState(false)

const askAI = async () => {
  if (!question) return
  setLoading(true)

  const res = await axios.post("http://localhost:5000/ai/ask", {
    question,
    recipe
  })

  setChat(prev => [
    ...prev,
    { user: question },
    { ai: res.data.reply }
  ])

  setQuestion("")
  setLoading(false)
}

  return (
    <div className="recipe-page" style={{marginTop:"70px"}}>

      {/* ===== HEADER ===== */}
      <div className="recipe-hero">
        <img
          src={`http://localhost:5000/images/${recipe.coverImage}`}
          alt={recipe.title}
        />

        <div className="overlay">
          <button className='btnRetour' style={{width:"115px"}}  onClick={() => window.history.back()}>← Retour</button>
          <h1>{recipe.title}</h1>

          <div className="author">
            <img src={profileImg} alt="Auteur" />
            <span>{recipe.email ?? "Auteur inconnu"}</span>
          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="recipe-content" style={{marginTop:"10px"}}>

        {/* INGREDIENTS */}
        <section className="cardRD">
          <h3>🧂 Ingrédients</h3>
          <ul>
            {recipe.ingredients?.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </section>

        {/* INSTRUCTIONS */}
        <section className="cardRD" >
          <h3>👨‍🍳 Instructions</h3>
          <p>{recipe.instructions}</p>
        </section>

      </div>
    </div>
  )
}