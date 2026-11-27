// src/components/CandidateCard.jsx
import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <div className={`candidate-card ${isLeading ? "candidate-leading" : ""}`}>
      {isLeading && <span className="leading-badge">Unggul</span>}

      <StudentProfile
        name={student.name}
        grade={student.grade}
        role={student.role}
        skills={student.skills}
        avatar={student.avatar}
        isActive={student.isActive}
      />

      <p className="vote-count">{votes}</p>

      <div className="vote-actions">
        <button className="btn-vote" onClick={() => onVote(student.id)}>
          + Vote
        </button>
        <button
          className="btn-unvote"
          onClick={() => onUnvote(student.id)}
          disabled={votes === 0}
        >
          −
        </button>
      </div>
    </div>
  );
}

export default CandidateCard;
