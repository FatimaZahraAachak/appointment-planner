import React, { useState } from "react";

import { AppointmentForm } from "../../components/appointmentForm/AppointmentForm";
import { TileList } from "../../components/tileList/TileList";
import '../../components/FormAndList.css';

export const AppointmentsPage = ({ appointments, contacts, addAppointments }) => {
  /*
  Define state variables for 
  appointment info
  */
  const [title, setTitle] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    /*
    Add contact info and clear data  
    */
    addAppointments(title, contact, date, time);

    setTitle("");
    setContact("");
    setDate("");
    setTime("");
  };

  return (
    <div className="page-container">
      <section className="form-section">
        <h2>Add Appointment</h2>
        <AppointmentForm title={title} setTitle={setTitle} contact={contact} setContact={setContact} date={date} setDate={setDate} time={time} setTime={setTime} handleSubmit={handleSubmit} contacts={contacts} />
      </section>
      <hr />
      <section className="form-section">
        <h2>Appointments</h2>
        <TileList data={appointments} />
      </section>
    </div>
  );
};