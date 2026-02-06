import clsx from 'clsx';
import { useState } from 'react'
import { languages } from './languages'

export default function App() {

  const [currentWord, setCurrentWord] = useState("react")
  const [guessLetter, setGuessLetter] = useState([])

  const alphabet = "abcdefghijklmnopqrstuvwxyz"  

  // [{letter: "a", correct: false}

  function handleKeyboardClick(letter){ 

    console.log(guessLetter.map(each=>each.letter));
    console.log(letter);    

    const newObj = guessLetter.map(each=>each.letter).includes(letter) === false && 
                     [...currentWord].includes(letter) ?
                     { letter: letter, correct: true } :
                     { letter: letter, correct: false }
    
    console.log(newObj);    

    setGuessLetter((prev) =>  [...prev, newObj])
  }

  console.log(guessLetter);
  

  return (
    <div>
            
      <main>
        <header>
          <h1>Assembly Endgame</h1>
          <p>Guess the word in under 8 attempts to keep the programming 
            world safe from Assembly!</p>
        </header>

        <section className='game-status'>
          <h2>You Win!<span>&#127881;</span></h2>
          <p>Well done!</p>
        </section>


        <section className='allLanguages'>
          {languages.map(each => <span 
                                    className='lang-chip'
                                    style={{ backgroundColor: each.backgroundColor, 
                                      color: each.color  }}
                                    key={each.name}>
                                      {each.name}                                  
                                  </span>)}
        </section>

        <section className='guessingLine'>
          {[...currentWord].map((each, index) => <span key={index} className='letterGuess'>{each.toUpperCase()}</span>)}
        </section>

        <section className='keyboard'>
            {[...alphabet].map((each, index) => <button 
                                                 key={index} 
                                                 className={clsx('btn', guessLetter.correct && guessLetter.length > 0 ? "btn-correct" : "btn-wrong")}
                                                 onClick={() => handleKeyboardClick(each)}
                                                 >
                                                  {each.toUpperCase()}
                                                 </button>)}                                
        </section>

        <button className="new-game">New Game</button>

      </main>

    </div>
         )
  
}