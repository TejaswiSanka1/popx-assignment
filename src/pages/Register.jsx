import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");

  const handleSubmit = () => {
    const user = {
      fullName,
      phone,
      email,
      password,
      company,
      agency,
    };

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/profile");
  };

  return (
    <div className="container">
      <h1>Create your PopX account</h1>

      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <p>Are you an Agency?</p>

      <label>
        <input
          type="radio"
          name="agency"
          value="Yes"
          checked={agency === "Yes"}
          onChange={(e) => setAgency(e.target.value)}
        />
        Yes
      </label>

      <label>
        <input
          type="radio"
          name="agency"
          value="No"
          checked={agency === "No"}
          onChange={(e) => setAgency(e.target.value)}
        />
        No
      </label>

      <button className="primary-btn" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  );
}

export default Register;