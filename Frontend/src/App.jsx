import { useState, useEffect } from 'react'
import 'prismjs/themes/prism-tomorrow.css'
import Prism from "prismjs"
import Editor from 'react-simple-code-editor';
import Markdown from 'react-markdown';
import axios from 'axios';
import reHypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(`function add(a,b){
                    return a+b;
  }`)

  const [review, setReview] = useState("")

  async function reviewCode(){
    const response = await axios.post("http://localhost:3000/ai/get-review",{code})


    setReview(response.data)
  }
    

  useEffect(() => {
    Prism.highlightAll()
  }, [])

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => Prism.highlight(code, Prism.languages.javascript, 'javascript')}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                borderRadius: '0.5rem',
                height: '100%',
                width: '100%'
              }}
            />
          </div>
          <div className="review" onClick={reviewCode}>Review</div>
        </div>
        <div className="right">
          <Markdown
            rehypePlugins={[reHypeHighlight]}
          >{review}</Markdown>          
        </div>
      </main>
    </>
  )
}

export default App
