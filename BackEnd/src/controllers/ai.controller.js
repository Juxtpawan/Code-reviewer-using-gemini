const aiService = require("../services/ai.service")


module.exports.getReview = async (req, res) => {

    const code = req.body.code;
    console.log("Received code for review:", code);

    if (!code) {
        return res.status(400).send("code is required")
    }

    const response = await aiService.generateContent(code);
    console.log("Generated response:", response);

    res.send(response);
}

