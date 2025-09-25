import { useState } from 'react'
import './App.css'

function Square({ value, onSquareClick }){

  return <button className='square' onClick={onSquareClick} >{value}</button>

  

    
  

}

function App() {
  
  const [xIsNext,setxIsNext] = useState(true);
  const [square,setsquare] = useState(Array(9).fill(null))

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
  
  
  function handleClick(i){
    if (square[i] || calculateWinner(square)) {return;}


    const nextSquares = square.slice()


    xIsNext? nextSquares[i] = 'X': nextSquares[i]='O';
    setxIsNext(!xIsNext)
    setsquare(nextSquares)
  }



  return (
   <> 

      <h1>{status}</h1>
      <div className='board-row'>
        <Square value={square[0]} onSquareClick={() => handleClick(0)}/>
        <Square value={square[1]} onSquareClick={() => handleClick(1)}/>
        <Square value={square[2]} onSquareClick={() => handleClick(2)}/>
      </div>

      <div className='board-row'>
        <Square value={square[3]} onSquareClick={() => handleClick(3)}/>
        <Square value={square[4]} onSquareClick={() => handleClick(4)}/>
        <Square value={square[5]} onSquareClick={() => handleClick(5)}/>
      </div>

      <div className='board-row'>
        <Square value={square[6]} onSquareClick={() => handleClick(6)}/>
        <Square value={square[7]} onSquareClick={() => handleClick(7)}/>
        <Square value={square[8]} onSquareClick={() => handleClick(8)}/>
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
      return squares[a];
    }
  }
  return null;
}

export default App
