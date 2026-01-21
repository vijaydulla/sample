import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    terms: false,
  });

  const [errors, setErrors] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors("");

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.message);
      } else {
        alert(data.message);
        setFormData({
          fullname: "",
          email: "",
          password: "",
          phone: "",
          gender: "",
          terms: false,
        });
      }
    } catch (error) {
      setErrors("Server error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <input type="text" name="fullname" placeholder="Full Name"
        value={formData.fullname} onChange={handleChange} />

      <input type="email" name="email" placeholder="Email"
        value={formData.email} onChange={handleChange} />

      <input type="password" name="password" placeholder="Password"
        value={formData.password} onChange={handleChange} />

      <input type="tel" name="phone" placeholder="Phone Number"
        value={formData.phone} onChange={handleChange} />

      <div>
        <label>
          <input type="radio" name="gender" value="Male"
            onChange={handleChange} /> Male
        </label>
        <label>
          <input type="radio" name="gender" value="Female"
            onChange={handleChange} /> Female
        </label>
      </div>

      <label>
        <input type="checkbox" name="terms"
          checked={formData.terms}
          onChange={handleChange} />
        Accept Terms
      </label>

      <br />
      {errors && <p style={{ color: "red" }}>{errors}</p>}

      <button type="submit">Register</button>
    </form>
  );
}

export default App;