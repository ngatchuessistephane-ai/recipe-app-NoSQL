import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AddFoodRecipe.css'

export default function AddFoodRecipe() {

    const [recipeData, setRecipeData] = useState({})
    const [preview, setPreview] = useState(null)
    const navigate = useNavigate()

    const onHandleChange = (e) => {
        let value

        if (e.target.name === "ingredients") {
            value = e.target.value.split(",")
        } 
        else if (e.target.name === "file") {
            value = e.target.files[0]
            setPreview(URL.createObjectURL(e.target.files[0])) // 🔥 preview image
        } 
        else {
            value = e.target.value
        }

        setRecipeData(prev => ({ ...prev, [e.target.name]: value }))
    }

    const onHandleSubmit = async (e) => {
        e.preventDefault()

        await axios.post("http://localhost:5000/recipe", recipeData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'authorization': 'bearer ' + localStorage.getItem("token")
            }
        })

        navigate("/")
    }

    return (
        <div className="add-page">

            <div className="add-container">

                {/* LEFT SIDE (FORM) */}
                <form className="add-form" onSubmit={onHandleSubmit}>

                    <h2>🍳 Ajouter une recette</h2>

                    <div className="grid">

                        <div className="form-group">
                            <label>Titre</label>
                            <input type="text" name="title" onChange={onHandleChange} required />
                        </div>

                        <div className="form-group">
                            <label>Temps</label>
                            <input type="text" name="time" onChange={onHandleChange} required />
                        </div>

                        <div className="form-group full">
                            <label>Ingrédients (séparés par virgule)</label>
                            <textarea name="ingredients" rows="4" onChange={onHandleChange} required />
                        </div>

                        <div className="form-group full">
                            <label>Instructions</label>
                            <textarea name="instructions" rows="5" onChange={onHandleChange} required />
                        </div>

                        <div className="form-group full">
                            <label>Image</label>
                            <input type="file" name="file" onChange={onHandleChange} required />
                        </div>

                    </div>

                    <button className="submit-btn">✨ Publier la recette</button>

                </form>

                {/* RIGHT SIDE (PREVIEW) */}
                <div className="preview">

                    <h3>👀 Aperçu</h3>

                    {preview ? (
                        <img src={preview} alt="preview" />
                    ) : (
                        <div className="placeholder">
                            Image de la recette
                        </div>
                    )}

                    <div className="preview-info">
                        <h4>{recipeData.title || "Titre de la recette"}</h4>
                        <p>{recipeData.time || "Temps de préparation"}</p>
                    </div>

                </div>

            </div>

        </div>
    )
}