import { useState } from "react";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";
import { students } from "../data/studentData";

const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((s) => [s.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  function handleVote(id) {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }

  function handleUnvote(id) {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  }

  function handleReset() {
    setVotes(initialVotes);
  }

  const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);
  const maxVotes = Math.max(...Object.values(votes));

  // Ambil daftar kandidat unggul (bisa 1 orang atau 2 orang jika seri)
  const leadingCandidates =
    totalVotes > 0
      ? candidates.filter((student) => votes[student.id] === maxVotes)
      : [];

  // Lencana "Unggul" hanya muncul jika hanya ada 1 pemimpin (tidak seri)
  const isSingleLeader = leadingCandidates.length === 1;

  return (
    <div className="voting-container">
      {/* Header Atas */}
      <header className="voting-header">
        <div className="header-title">
          <span>⚡</span>
          <h2>Student Voting App</h2>
        </div>
        <span className="live-indicator">● Live</span>
      </header>

      {/* Isi Utama */}
      <main className="voting-body">
        <div className="candidates-grid">
          {candidates.map((student) => {
            const isLeading =
              isSingleLeader && votes[student.id] === maxVotes;

            return (
              <CandidateCard
                key={student.id}
                student={student}
                votes={votes[student.id]}
                isLeading={isLeading}
                onVote={handleVote}
                onUnvote={handleUnvote}
              />
            );
          })}
        </div>

        <VoteBar candidates={candidates} votes={votes} />

        <VoteSummary
          totalVotes={totalVotes}
          leadingCandidates={leadingCandidates}
          onReset={handleReset}
        />
      </main>
    </div>
  );
}

export default StudentVoting;
