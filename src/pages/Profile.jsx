function Profile() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="container">
      <h3>Account Settings</h3>

      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
        />

        <div>
          <h4>
            {user.fullName || "Marry Doe"}
          </h4>

          <p>
            {user.email ||
              "marry@gmail.com"}
          </p>
        </div>
      </div>

      <p>
        Lorem ipsum dolor sit amet
        consectetur adipisicing elit.
        Eligendi, quas.
      </p>
    </div>
  );
}

export default Profile;