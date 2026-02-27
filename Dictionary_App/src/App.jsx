import React, { useEffect, useState } from 'react'
import './App.css';
import img from "../src/assets/speaker.png"

const App = () => {

    let url = "https://api.dictionaryapi.dev/api/v2/entries/en/"

    const [word,setWord] = useState("");
    const [result,setResult] = useState({});
    const [phonetics,setPhonetics] = useState([]);
    const [meanArray,setMeanArray] = useState([]);

    const[meaning,setMeaning] = useState({
      def : "",
      example : ""
    });

    const [pho,setPho] = useState({
        text : "",
        audio: ""
    });

    const fetchData = async (u)=>{
        const res = await fetch(u);
        const data = await res.json();

        if(res.ok){
          setResult(data[0]);
        setPhonetics(data[0].phonetics);
        setMeanArray(data[0].meanings[0].definitions);
        }
    }

    const handleSearch = ()=>{

       
        setPho({text:"",audio:""});
        setResult({});
        setPhonetics([]);
        setMeaning({def:"",example:""});

        const properURL = `${url}${word}`;
        fetchData(properURL);
    }

    useEffect(()=>{
        phonetics.forEach((a)=>{
            if(a.audio){
                setPho({
                    text: a.text,
                    audio: a.audio
                });
            }
        });

        if(meanArray.length > 0){
            setMeaning({
                def : meanArray[0].definition,
                example : meanArray[0].example
            });
        }

    },[phonetics,meanArray]);

    const playAudio = ()=>{
        if(pho.audio){
            const audio = new Audio(pho.audio);
            audio.play();
        }
    }

    return (
        <div className='Page'>
            <div className="card">

                <div className="search-box">
                    <div className="input-box">
                        <input
                            type="text"
                            onChange={(e)=>setWord(e.target.value)}
                        />
                    </div>

                    <div className="search" onClick={handleSearch}>
                        Search
                    </div>
                </div>

                {result.word && (
                <div className="display">

                    <div className="word">

                        <div className="word1">
                            <h3>{result.word}</h3>
                            <p>{pho.text}</p>
                            <p>
                              ({result.meanings?.[0]?.partOfSpeech})
                            </p>
                        </div>

                        <div className="sound">
                            <img
                                src={img}
                                alt=""
                                onClick={playAudio}
                                style={{cursor:"pointer"}}
                            />
                        </div>

                    </div>

                   
                    <div className="meaning">
                        <div className="meaning-head">
                            <h3>Meaning :</h3>
                        </div>

                        <div className="act-meaning">
                            <p>{meaning.def}</p>
                            {meaning.example && (
                                <p><i>Example: {meaning.example}</i></p>
                            )}
                        </div>
                    </div>

                </div>
                )}

            </div>
        </div>
    )
}

export default App;