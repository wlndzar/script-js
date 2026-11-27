function SkillsBadge({ skills }) {
  return (
    <div className="skills-container">
      {skills.map((skill) => (
        <span key={skill} className="badge">{skill}</span>
      ))}
    </div>
  )
}
        
export default SkillsBadge;