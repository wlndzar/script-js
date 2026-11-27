function ProfileImage({ avatar }) {
  return (
    <div className="profile-image-container">
        <img
            src={avatar}
            alt="Student Avatar"
            width="150"
            height="150"
            className="avatar-img"
        />
    </div>
  )
}

export default ProfileImage;
