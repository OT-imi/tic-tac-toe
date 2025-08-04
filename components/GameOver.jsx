export default function GameOver({ winner,onRestart }) {
    return (
        <div id="game-over">
            <h2>The Game Is Over!</h2>
            {winner && <p>{winner} won!</p>}
            {!winner && <p>It is a Draw!</p>}
            <p>
                <button onClick={onRestart}>Want a Rematch?</button>
                </p>
            </div>
    )
}