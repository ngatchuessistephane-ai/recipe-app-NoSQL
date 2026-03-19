import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../styles/EditRecipe.css'

export default function EditRecipe() {

    const [recipeData, setRecipeData] = useState({})
    const [preview, setPreview] = useState(null)
    const [oldImage, setOldImage] = useState(null)

    const navigate = useNavigate()
    const { id } = useParams()

    // 🔥 Charger les données
    useEffect(() => {
        const getData = async () => {
            const res = await axios.get(`http://localhost:5000/recipe/${id}`)

            setRecipeData({
                title: res.data.title,
                ingredients: res.data.ingredients.join(","),
                instructions: res.data.instructions,
                time: res.data.time
            })

            setOldImage(`http://localhost:5000/images/${res.data.coverImage}`)
        }

        getData()
    }, [id])

    // 🔥 Handle input
    const onHandleChange = (e) => {
        let value

        if (e.target.name === "ingredients") {
            value = e.target.value
        } 
        else if (e.target.name === "file") {
            value = e.target.files[0]
            setPreview(URL.createObjectURL(e.target.files[0]))
        } 
        else {
            value = e.target.value
        }

        setRecipeData(prev => ({ ...prev, [e.target.name]: value }))
    }

    // 🔥 Submit
    const onHandleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData()

        formData.append("title", recipeData.title)
        formData.append("time", recipeData.time)
        formData.append("ingredients", recipeData.ingredients)
        formData.append("instructions", recipeData.instructions)

        if (recipeData.file) {
            formData.append("file", recipeData.file)
        }

        await axios.put(`http://localhost:5000/recipe/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'authorization': 'bearer ' + localStorage.getItem("token")
            }
        })

        navigate("/myRecipe")
    }

    return (
        <div className="edit-page">

            <div className="edit-container">

                {/* FORM */}
                <form className="edit-form" onSubmit={onHandleSubmit}>

                    <h2>✏️ Modifier la recette</h2>

                    <div className="grid">

                        <div className="form-group">
                            <label>Titre</label>
                            <input
                                type="text"
                                name="title"
                                value={recipeData.title || ""}
                                onChange={onHandleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Temps</label>
                            <input
                                type="text"
                                name="time"
                                value={recipeData.time || ""}
                                onChange={onHandleChange}
                            />
                        </div>

                        <div className="form-group full">
                            <label>Ingrédients</label>
                            <textarea
                                name="ingredients"
                                rows="4"
                                value={recipeData.ingredients || ""}
                                onChange={onHandleChange}
                            />
                        </div>

                        <div className="form-group full">
                            <label>Instructions</label>
                            <textarea
                                name="instructions"
                                rows="5"
                                value={recipeData.instructions || ""}
                                onChange={onHandleChange}
                            />
                        </div>

                        <div className="form-group full">
                            <label>Changer l'image</label>
                            <input
                                type="file"
                                name="file"
                                onChange={onHandleChange}
                            />
                        </div>

                    </div>

                    <button className="submit-btn">💾 Enregistrer</button>

                </form>

                {/* PREVIEW */}
                <div className="preview">

                    <h3>👀 Aperçu</h3>

                    <img
                        src={preview || oldImage}
                        alt="preview"
                    />

                    <div className="preview-info">
                        <h4>{recipeData.title || "Titre"}</h4>
                        <p>{recipeData.time || "Temps"}</p>
                    </div>

                </div>

            </div>

        </div>
    )
}