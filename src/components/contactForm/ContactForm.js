import React from "react";

export const ContactForm = ({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  handleSubmit
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required></input>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" pattern="[0-9]{10}" required></input>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required></input>
      <button type="submit">Ajouter Contact</button>
    </form>
  );
};

