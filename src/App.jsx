import { useState } from 'react'
import './App.css'

function App() {
    
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("fr");

  const [Text,setText] = useState("Hello how are you ?")
  const [Transtext,setTransText] = useState("")

  function handleInputChnage(e) {
    setText(e.target.value)
  }

 async function click() {
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(Text)}&langpair=${fromLang}|${toLang}`
      );
      const data = await res.json();

      // Use translatedText or fallback to matches
      const translated =
        data.responseData.translatedText ||
        data.matches?.find(m => m.translation)?.translation;
      if(translated){
        setTransText(translated.trim());
      }
      else{
        setTransText("Translation failed")
      }
    } catch (error) {
      console.log("your error is:\n", error);
    }
  }


  function speakText(text, lang) {
  if (!text) return;
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 1;      // 0.1–10, default 1
  utterance.pitch = 1;     // 0–2, default 1
  speechSynthesis.speak(utterance);
}

function copyToClipboard(text) {
  if (!text) return;
  navigator.clipboard.writeText(text)
    .then(() => {
      alert("Copied to clipboard!");
    })
    .catch((err) => {
      console.error("Failed to copy text:", err);
    });
}

  return (
    <div className='background'>
      
      <div className="logo">
        <img src="/image.png" alt="logo_image" />
      </div>
    
        <div className="cards">
          <div className="from">
            <nav>
              <p>Detect Language</p>
              <label >
              <input type="radio" name="nav" value="en" checked={fromLang === "en"} onChange={(e) => setFromLang(e.target.value)} />
              <p>Engilsh</p>
              </label>
              <label >
              <input type="radio" name="nav" value="fr" checked={fromLang === "fr"} onChange={(e) => setFromLang(e.target.value)}/>
              <p >French</p>
              </label>
              <div className="dropdown">
              <label >
              <input type="radio" name="nav" value="es" checked={fromLang === "es"} onChange={(e) => setFromLang(e.target.value)}/>
              <p >Spanish</p>
              </label>
                {/* <img id='drop' src="/Expand_down.svg" alt="" /> */}
              </div>
            </nav>
            <div >
                <textarea name="text-area" id="inp-text"  value={Text} onChange={handleInputChnage} maxLength={500}>

                </textarea>
            </div>
            <footer>
                <div className="lf">
                    <img src="/sound_max_fill.svg" alt="" className="im-b"  onClick={() => speakText(Text, fromLang)}/>
                    <img src="/Copy.svg" alt="" className="im-b" onClick={() => copyToClipboard(Text)}/>
                </div>
                <div className="rf">
                    <p>{Text.length}/500</p>
                    <div className="btn" onClick={click}>
                      <img src="/Sort_alfa.svg" alt="" />
                      <p>Translate</p>
                    </div>
                </div>
            </footer>
          </div>

          <div className="to" style={{backgroundColor:"rgba(56, 53, 53, 1)", border:"2px solid black"}}>
            <nav style={{borderBottom:"2px solid black"}}>
              <p>Detect Language</p>
              <label >
              <input type="radio" name="nav-1" value="en" checked={toLang === "en"} onChange={(e) => setToLang(e.target.value)}/>
              <p>Engilsh</p>
              </label>
              <label >
              <input type="radio" name="nav-1" value="fr"  checked={toLang === "fr"} onChange={(e) => setToLang(e.target.value)}  />
              <p>French</p>
              </label>
              <div className="dropdown">
                <label >
              <input type="radio" name="nav-1" value="es" checked={toLang === "es"} onChange={(e) => setToLang(e.target.value)}/>
              <p>Spanish</p>
              </label>
                {/* <img id='drop' src="/Expand_down.svg" alt="" /> */}
              </div>
            </nav>
            <div className="txt">
              {Transtext}
            </div>
            <footer>
                <div className="lf">
                    <img src="/sound_max_fill.svg" alt=""  className="im-b" onClick={() => speakText(Transtext, toLang)}/>
                    <img src="/Copy.svg" alt="" className="im-b" onClick={() => copyToClipboard(Transtext)}/>
                </div>
            </footer>
          </div>
        </div>

    </div>
  )
}

export default App
