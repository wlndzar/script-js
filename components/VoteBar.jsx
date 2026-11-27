// src/components/VoteBar.jsx
function VoteBar({ candidates, votes }) {
  // Pastikan memakai [0] dan [1] di sini:
  const vote1 = votes[candidates[0]?.id] || 0;
  const vote2 = votes[candidates[1]?.id] || 0;
  const total = vote1 + vote2;

  const percent1 = total === 0 ? 50 : (vote1 / total) * 100;
  const percent2 = total === 0 ? 50 : (vote2 / total) * 100;

  return (
    <div className="vote-bar-container">
      <div
        className="vote-bar-fill candidate-1"
        style={{ width: `${percent1}%` }}
      />
      <div
        className="vote-bar-fill candidate-2"
        style={{ width: `${percent2}%` }}
      />
    </div>
  );
}

export default VoteBar;
