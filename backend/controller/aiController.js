const { GoogleGenerativeAI } = require("@google/generative-ai")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const askGemini = async (req, res) => {
  try {
    const { question, recipe } = req.body

    if (!question || !recipe) {
      return res.status(400).json({
        message: "Question ou recette manquante"
      })
    }

    const title = recipe.title || "Recette sans titre"
    const instructions = recipe.instructions || "Aucune instruction"
    const ingredients = Array.isArray(recipe.ingredients)
      ? recipe.ingredients.join(", ")
      : "Non précisés"

    const model = genAI.getGenerativeModel({
      model: "gemini-pro" // ✅ CORRECTION CRITIQUE
    })

    const prompt = `
Tu es un chef professionnel.

Recette : ${title}
Ingrédients : ${ingredients}
Instructions : ${instructions}

Question : ${question}

Réponds clairement en français.
`

    const result = await model.generateContent(prompt)
    const response = result.response.text()

    res.status(200).json({ reply: response })

  } catch (error) {
    console.error("❌ ERREUR GEMINI :", error)
    res.status(500).json({
      message: "Erreur serveur Gemini",
      error: error.message
    })
  }
}

module.exports = { askGemini }
