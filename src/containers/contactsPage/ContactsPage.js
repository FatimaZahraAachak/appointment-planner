import React, { useState, useEffect } from "react";

import { ContactForm } from "../../components/contactForm/ContactForm";
import { TileList } from "../../components/tileList/TileList";
import '../../components/FormAndList.css';

export const ContactsPage = ({ contacts, addContacts }) => {
  /*
  Define state variables for 
  contact info and duplicate check
  */
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [isDuplicate, setIsduplicate] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    /*
    Add contact info and clear data
    if the contact name is not a duplicate
    */
    if (!isDuplicate) {
      addContacts(name, phone, email);
      setName("");
      setPhone("");
      setEmail("");

    }
    else {
      alert("Ce nom existe deja!")
    }
  };

  /*
  Using hooks, check for contact name in the 
  contacts array variable in props
  */
  useEffect(() => {
    const duplicate = contacts.some((contact) => contact.name.toLowerCase() === name.toLocaleLowerCase());
    setIsduplicate(duplicate);
  }, [name, contacts])

  return (
    <div className="page-container">
      <section className="form-section">
        <h2>Add Contact</h2>
        <ContactForm name={name} setName={setName} phone={phone} setPhone={setPhone} email={email} setEmail={setEmail}
          handleSubmit={handleSubmit} />
        {isDuplicate && <p style={{ color: "red" }}> Duplicate name !</p>}
      </section>
      <hr />
      <section className="list-section">
        <h2>Contacts</h2>
        <TileList data={contacts} />
      </section>
    </div>
  );
};
