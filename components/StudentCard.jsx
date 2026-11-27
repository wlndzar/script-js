function StudentCard({ name, grade, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Class {grade}</p>
      <p>{role}</p>
    </div>
  );
}

export default StudentCard;