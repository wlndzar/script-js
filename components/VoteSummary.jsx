// src/components/VoteSummary.jsx
function VoteSummary({ totalVotes, leadingCandidates, onReset }) {
  const renderStatus = () => {
    if (totalVotes === 0) return "Belum ada vote";
    if (leadingCandidates.length > 1) return "Seri";
    // Pastikan memakai [0] di sini:
    return `Unggul: ${leadingCandidates[0]?.name}`;
  };

  return (
    <div className="vote-summary">
      <div className="summary-text">
        <span>Total vote: {totalVotes}</span>
        <span className="dot">•</span>
        <span>{renderStatus()}</span>
      </div>

      <button
        className="btn-reset"
        onClick={onReset}
        disabled={totalVotes === 0}
      >
        ↻ Reset Vote
      </button>
    </div>
  );
}

export default VoteSummary;
