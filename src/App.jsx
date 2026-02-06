import clsx from 'clsx';
import Confetti from "react-confetti"
import { useState } from 'react'
import { languages } from './languages'
import { getFarewellText,getRandomWord } from './utils.js';

export default function App() {

  // const [currentWord, setCurrentWord] = useState("complex")
  const [currentWord, setCurrentWord] = useState(()=>getRandomWord())  
  const [guessLetter, setGuessLetter] = useState([])
  // guessLetter = [{letter: "a", correct: true}, {letter: "e", correct: true}...]
  const alphabet = "abcdefghijklmnopqrstuvwxyz"  
  //Check for and add up all the guessLetter.correct = false
  const wrongGuessCount = guessLetter.filter(each => each.correct === false).length
  const allLettersGuessed = [...currentWord].map(eachLetter => guessLetter.map(each=>each.letter).includes(eachLetter))
  const allLettersGuessedTrue = allLettersGuessed.every(Boolean);
  
  
  const isGameOver = wrongGuessCount >= 8 || allLettersGuessedTrue ? 
                      <button className="new-game">New Game</button> : 
                      null
                      
  const youWon = isGameOver && allLettersGuessedTrue
  const youLost = isGameOver && wrongGuessCount >= 8
  
  const youWonLostElement = (()=>{

    //Get index of last guessLetter.correct === false
    //Use that index to get name from languages array 
    //Put that name into the function when it is invoked

      const allTheIncorrectGuesses = guessLetter.filter(eachGuess => eachGuess.correct === false)
      const lastIncorrectGuessLetter = allTheIncorrectGuesses.length - 1
      
      if(youWon) {
        return (
          <>
            <section className='game-status'>
              <h2>You Win!<span>🎉</span></h2>
              <p>Well done!</p>
            </section>
            <Confetti 
              width={window.innerWidth}
              height={window.innerHeight}
              initialVelocityX = {20}
              initialVelocityY = {20}
            />
          </>
        )
        } else if (youLost) {
          return (<section className='game-status'>
                    <h2>Game Over!<span>🎉</span></h2>
                    <p>You lose! Better start learning Assembly!</p>
                  </section>)
        } else if (guessLetter.length > 0 && guessLetter[guessLetter.length-1].correct === false) {
          return (<section className='game-status'>
                    <p>{getFarewellText(languages[lastIncorrectGuessLetter].name)}</p>
                  </section>)
        } else {
          null
        }
    })();
 
//Normal - no text
//a wrong guess (last guessLetter.correct === false) - random text about losing a lang
//8 wrong guesses/youLost - you lost
//correct guesses/youWon - you won

  function handleKeyboardClick(letter){ 
    if(!guessLetter.map(each=>each.letter).includes(letter)){
      let newObj = { letter: letter, correct: false }
      if([...currentWord].includes(letter)){
          newObj = { letter: letter, correct: true }          
        } 
    setGuessLetter((prev) =>  [...prev, newObj])
    }
  }

  const keyboardElements = alphabet.split("").map(letter => {
    const isGuessed = guessLetter.map(each=>each.letter).includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter)
    const isWrong = isGuessed && !currentWord.includes(letter)
    const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })
        
        return (
            <button
                className={className}
                key={letter}
                disabled = {youLost || youWon}
                onClick={() => handleKeyboardClick(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

  const langELements = languages.map((each, index) => {
    const isLangLost = index < wrongGuessCount
      // const className = clsx("lang-chip", isLangLost && "lost")
 
    return (<span 
              key={each.name}
              className = {!isLangLost ? "lang-chip" : "lang-chip lost"}
              style={{ backgroundColor: each.backgroundColor, 
                        color: each.color  }}
              >
              {each.name}                                  
             </span>
           )
  })  
  
  const guessingLineElement =  [...currentWord].map((each, index) => 
                            <span key={index} 
                                  className='letterGuess'>
                                  {youLost ? 
                                   each.toUpperCase() :
                                    guessLetter[guessLetter.length-1] && 
                                    guessLetter.map(eachletter=>eachletter.letter).includes(each) ? 
                                     each.toUpperCase(): 
                                     ""}
                            </span>     
                                                  )                       


function startNewGame(){
  setCurrentWord(getRandomWord())
  setGuessLetter([])
}
                                              


  return (
    <div>            
      <main>
        <header>
          <h1>Wordle to Save Our Coding Lanaguages!</h1>
          <p>Guess the word in under 8 attempts to keep the programming 
            world safe from Assembly!</p>
        </header>

        <section className='game-status-container'>
          <section className='game-status'>
            {youWonLostElement}
          </section>
        </section>


        <section className='allLanguages'>
          {langELements}
        </section>

        <section className='guessingLine'>
          {guessingLineElement}
        </section>

        <section className='keyboard'>
            {keyboardElements}                                
        </section>

         <section>
            {isGameOver ? 
                <button 
                  className="new-game"
                  onClick={startNewGame}
                  >
                    New Game
                </button> : 
                null 
                }                                
        </section>

      </main>

    </div>
         )
  
}


