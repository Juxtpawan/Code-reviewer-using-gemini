const { HuggingFaceInference } = require("@langchain/community/llms/hf");
require('dotenv').config();

const systemPrompt = `
<|begin_of_text|><|start_header_id|>system<|end_header_id|>

Expert code reviewer. Find bugs, security issues, and improvements.<|eot_id|><|start_header_id|>user<|end_header_id|>
{javascript}
{code}
<|eot_id|><|start_header_id|>assistant<|end_header_id|>

Review:




## Ultra-Concise Version (Base)

Code review by expert engineer.

Code ({javascript}):
{javascript}
{code}


Review:


stop_sequences: ["<|eot_id|>"]
`

const model = new HuggingFaceInference({
  model: "meta-llama/Llama-3.1-8B",
  temperature: 0.7,
  maxTokens: 100,
  apiKey: process.env.HUGGINGFACEHUB_API_TOKEN
});


async function generateContent(prompt) {
  try {
    console.log("Sending prompt to model...");
    const result = await model.invoke(systemPrompt + "\n" + prompt);
    console.log("Model response received.");
    return result;
  }

  catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
}


module.exports = {
  generateContent
}
