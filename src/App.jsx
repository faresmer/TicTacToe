import { useState } from 'react'
import './App.css'

function Square({ value, onSquareClick , id }){

  return (
  <button className='square' id={id} onClick={onSquareClick} >
    {value}
  </button>
  )

  

    
  

}

function Board({ xIsNext, square, onPlay }) {
  
  function handleClick(i){
    if (square[i] || calculateWinner(square)) {return;}


    const nextSquares = square.slice()


    xIsNext? nextSquares[i] = 'X': nextSquares[i]='O';
    onPlay(nextSquares)
  }

  let count = 0;

  for (let i=0;i<9; i++){
    square[i] && count++;
  }

  const winner = calculateWinner(square);
  let status;
  if (winner){
    status = 'Winner: '+winner;
  }else if (count == 9) {
    status = 'Draw';
    
  }
   else {
    status = 'Next play: '+(xIsNext? 'X':'O')
  }

  



  return (
   <> 

      <h1>{status}</h1>
      <div className='board-row'>
        <Square value={square[0]} onSquareClick={() => handleClick(0)} id={0}/>
        <Square value={square[1]} onSquareClick={() => handleClick(1)} id={1}/>
        <Square value={square[2]} onSquareClick={() => handleClick(2)} id={2}/>
      </div>

      <div className='board-row'>
        <Square value={square[3]} onSquareClick={() => handleClick(3)} id={3}/>
        <Square value={square[4]} onSquareClick={() => handleClick(4)} id={4}/>
        <Square value={square[5]} onSquareClick={() => handleClick(5)} id={5}/>
      </div>

      <div className='board-row'>
        <Square value={square[6]} onSquareClick={() => handleClick(6)} id={6}/>
        <Square value={square[7]} onSquareClick={() => handleClick(7)} id={7}/>
        <Square value={square[8]} onSquareClick={() => handleClick(8)} id={8}/>
      </div>
     
   </>
  )
}

const colorWinner = (a,b,c,color) => {
      document.getElementById(a).style.backgroundColor = color
      document.getElementById(b).style.backgroundColor = color
      document.getElementById(c).style.backgroundColor = color
}

function Game(){
  
  const [xIsNext,setxIsNext] = useState(true);
  const [history,setHistory] = useState([Array(9).fill(null)])
  const [currentMove,setCurrentMove] = useState(0);
  const currentSquare = history[currentMove];

  function handlePlay(nextSquares){
    
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setxIsNext(!xIsNext)
    
  }

  function jumpTo(nextMove){
    setCurrentMove(nextMove)
    setxIsNext(nextMove % 2 === 0)
  }

   const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <ul>
        <li key={move}>
          <button onClick={() => {
            jumpTo(move);
            colorWinner(0,1,2,"aliceblue");
            colorWinner(3,4,5,"aliceblue");
            colorWinner(8,6,7,"aliceblue");
            

          }}>{description}</button>
        </li>
      </ul>
    );
  });

  
  return(
    <>
      <div className="game">
        <div className="game-board">
          <Board xIsNext={xIsNext} square={currentSquare} onPlay={handlePlay}/>
        </div>

        <div className="game-info">
          {moves}
        </div>

      </div>
    </>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {

      colorWinner(a,b,c,"green");

      return squares[a];
    }
  }
  return null;
}

export default Game;
