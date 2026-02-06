import { useState } from 'react'
import './App.css'

const winningcombination = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
   
]
function App() {
     const [board, setBoard] = useState(Array(9).fill(null));
     const [turn, setTurn] = useState("X");
     const [winner, setWinner] = useState(null);
     const [winningCells, setWinningCells] = useState([]);

     const [score, setScore] = useState({
       X:0,
       O:0,
       draws: 0,
     })

    const handleClick = (index) => {
       if(board[index] || winner) return;

       const newBoard = [...board];
       newBoard[index] = turn;
       setBoard(newBoard);

       const winCombo = checkWinner(newBoard);
       if(winCombo){
         setWinner(turn);
         setWinningCells(winCombo);
         setScore((prev) => ({
          ...prev,
          [turn] : prev[turn]+1
         }));
         return;
       }

       if(!newBoard.includes(null)){
         setWinner("draw");
         setScore((prev)=> ({
            ...prev, 
            draws: prev.draws+1,
         }));
         return ;
       }

       setTurn(turn === 'X' ? "O" : "X");
    };
     
    const checkWinner = (newBoard) => {
       for(let combo of winningcombination){
         const [a, b, c] = combo;
         if(
            newBoard[a] && 
            newBoard[a] === newBoard[b] && 
            newBoard[a] === newBoard[c]
         ){
           return combo;
         }
       }
       return null;
    }

  const restartRound = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
    setWinningCells([]);
  };

  const resetAll = () => {
    restartRound();
    setScore({ X: 0, O: 0, draws: 0 });
  };
  return (
     <div className="app">
          <div className="card">
             <h1>Tic-Tac-Toe</h1>
            
             <div className='scoreboard'>
                 <span className='x'>X: {score.X}</span>
                 <span className='draws'>Draws: {score.draws}</span>
                 <span className='o'>O: {score.O}</span>
             </div>

             {!winner && <p className='status'>Turn: {turn}</p>}
             {winner && winner !== "draw" && (
                <p className='status'>Winner: {winner}</p>
             )};

             <div className='board'>
                  {board.map((cell, idx) => (
                    <div
                      key={idx}
                      className={`cell ${
                         winningCells.includes(idx) ? "winner-cell" : ""
                      }`}
                      onClick={() => handleClick(idx)}
                    >
                      {cell}
                    </div>
                  ))}             
             </div>

             <div className='buttons'> 
                <button className='primary' onClick={restartRound}>
                    {winner ? "Play Again" : "Restart Round"}
                </button>
                <button onClick={resetAll}>Reset All</button>
             </div>
          </div>
     </div>
  )
}

export default App
