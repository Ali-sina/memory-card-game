function ScoreBoard({ score, bestScore }) {
  return (
    <div className="scoreboard">
      <div className="score-box">
        <h2>Current Score</h2>
        <p>{score}</p>
      </div>

      <div className="score-box">
        <h2>Best Score</h2>
        <p>{bestScore}</p>
      </div>
    </div>
  );
}

export default ScoreBoard;
