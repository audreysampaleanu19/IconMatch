import React, { useState, useEffect } from "react";
import "./Game.css";
import { Button } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";

function Game() {

  const [showOverlay, setShowOverlay] = useState(false);
  const [theme, setTheme] = useState("");

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [disabled, setDisabled] = useState(false);

const [matches, setMatches] = useState(0);
const [attempts, setAttempts] = useState(0);
const [misses, setMisses] = useState(0);
const [matchedCards, setMatchedCards] = useState([]);
const gamesPlayed = Number(localStorage.getItem("gamesPlayed")) || 0;

const accuracy =
  attempts === 0 ? 0 : Math.round((matches / attempts) * 100);

const [gameWon, setGameWon] = useState(false);

const [searchParams] = useSearchParams();
const difficulty = searchParams.get("difficulty");


    useEffect(() => {
    localStorage.setItem("matches", matches);
    localStorage.setItem("attempts", attempts);
    localStorage.setItem("misses", misses);
  }, [matches, attempts, misses]);

    useEffect(() => {
      localStorage.setItem("matches", matches);
    }, [matches]);

    useEffect(() => {
      localStorage.setItem("gamesPlayed", gamesPlayed);
    }, [gamesPlayed]);

  const createDeck = () => {

    let icons = [];

    if(theme === "fruits" && difficulty === "Easy"){
      icons = ["🍎", "🍌", "🍇","🥥"];
    }

    else if(theme === "fruits" && difficulty === "Intermediate"){
      icons = ["🍎", "🍌", "🍇", "🍉", "🍍","🥥"];
    }

    else if(theme === "fruits" && difficulty === "Hard"){
      icons = ["🍎", "🍌", "🍇", "🍉", "🍍","🥥", "🍒", "🍑", "🥭", "🍋‍🟩"];
    }

    else if(theme === "plants" && difficulty === "Easy"){
      icons = ["🌱", "🌻", "🌵","🌷"];
    }

    else if(theme === "plants" && difficulty === "Intermediate"){
      icons = ["🌱", "🌻", "🌵", "🌾", "🍀","🌷"];
    }

     else if(theme === "plants" && difficulty === "Hard"){
      icons = ["🌱", "🌻", "🌵", "🌾", "🍀","🌷", "🍁","💐", "🪻", "🪷"];
    }

    else if(theme === "random" && difficulty === "Easy") {
      icons = [ "😈","🗿","🧩","🚗"];
    }

    else if(theme === "random" && difficulty === "Intermediate") {
      icons = [ "😈","🗿","🧩","🚗","⚽", "🎸"];
    }

    else if (theme === "random" && difficulty === "Hard"){
      icons = [ "😈","🗿","🧩","🚗","⚽","⭐", "🎸", "🎬", "💻", "🧪"];
    }


    return icons.flatMap((icon) => [
      { id: crypto.randomUUID(), icon },
      { id: crypto.randomUUID(), icon }
    ]);
  }


  const shuffle = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };


  useEffect(() => {
    setShowOverlay(true);
  }, []);

  const startGame = () => {

  const gamesPlayed = Number(localStorage.getItem("gamesPlayed")) || 0;
  localStorage.setItem("gamesPlayed", gamesPlayed + 1);

    setCards(shuffle(createDeck()));
    setShowOverlay(false);
  };

const handleFlip = (card) => {

  if (disabled) return;
  if (flipped.includes(card.id)) return;


  const newFlipped = [...flipped, card.id];
  setFlipped(newFlipped);


  if(newFlipped.length === 2){

    setAttempts(prev => prev + 1);
    setDisabled(true);


    const firstCard = cards.find(c => c.id === newFlipped[0]);
    const secondCard = cards.find(c => c.id === newFlipped[1]);


if(firstCard.icon === secondCard.icon){
    // update matches counter
    setMatches(prev => prev + 1);
    // waiting period before removing matched pairs
    setTimeout(() => {

       setMatchedCards(prev => {
  const updated = [
    ...prev,
    firstCard.id,
    secondCard.id
  ];

  if (updated.length === cards.length) {
    setTimeout(() => {
      setGameWon(true);
    }, 300);
  }

  return updated;
});
        setFlipped([]);
        setDisabled(false);
    }, 800);

    } else {
      //increment miss count and flip cards back
      setMisses(prev => prev + 1);
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 800);
    }
  }
};


  return (
    <div className="game-page">


      <div className={showOverlay ? "blur" : ""}>
        <div className="game-board">

          <div className ="instructions">
            <p>Click the squares to reveal hidden Icons. Match pairs together in the least
               amount of attempts. <br /><br /></p>
          </div>
          <div className="cards">

    {cards.map((card)=>(
    <div
    key={card.id}
    className={`memory-card 
        ${flipped.includes(card.id) ? "flipped" : ""} 
        ${matchedCards.includes(card.id) ? "matched" : ""}
    `}
    onClick={() => handleFlip(card)}>

            <div className="card-inner">
            <div className="card-front">
                {card.icon}
            </div>
            <div className="card-back">
            </div>
            </div>
        </div>
        ))}
    
          </div>
          <div className="stats">
            <span>Attempt: {attempts}</span>
            <span>Matches: {matches}</span>
            <span>Misses: {misses}</span>
          </div>

          <div className="game-home-button">
          <Button variant="light" className="home-button"
            onClick={() => window.location.href = '/'}> Quit and Return Home
          </Button>
          </div>

        </div>
      </div>

    
      {showOverlay && (

        <div className="overlay-backdrop">
          <div className="overlay-card">
            <h2 className = 'pick-theme'>Pick a theme for this game session</h2>
            
            <div className="themes">

            <div className="theme-option"
                onClick={()=>setTheme("plants")}>
                <div className={`plant-theme ${theme === "plants" ? "selected" : ""}`}>
                🌱
                </div>
                <p>Plants</p>
            </div>


            <div className="theme-option"
                onClick={()=>setTheme("fruits")}>
                <div className={`fruits-theme ${theme === "fruits" ? "selected" : ""}`}>
                🍏
                </div>
                <p>Fruits</p>
            </div>


            <div className="theme-option"
                onClick={()=>setTheme("random")}>
                <div className={`random-theme ${theme === "random" ? "selected" : ""}`}>
                🧩
                </div>
                <p>Random</p>
            </div>

            </div>

            <Button variant= "light" className="start-button"
              disabled={!theme}
              onClick={startGame}>
              Start Game
            </Button>

            <Button variant= "light" className="home-button"
            onClick={() => window.location.href = '/'}>Go Back Home</Button>
          </div>
        </div>

      )}
        {gameWon && (
        <div className="overlay-backdrop">
            <div className="overlay-card">
            <h2 className="congrats">🎉 Congratulations! 🎉 <br /><br /></h2>
            <p className = "congrats-text">You completed {difficulty} Mode in {attempts} attempts!<br /></p>
            <p className = "congrats-text">Would you like to continue playing {difficulty} Mode, or go back home?</p>
            <Button variant= "light" className = "replay" onClick={() => window.location.reload()}>Play Again</Button>
            <Button variant= "light" className= "home-button" onClick={() => window.location.href = '/'}>Go Back Home</Button>
            </div>
        </div>
        )}

    </div>
  );
}



export default Game;