import React from 'react';
import './Contact.css';

export const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Get in Touch</h2>
      <form className="contact-form">
        <div className="form-field">
          <input type="text" id="firstname" name="firstname" required />
          <label htmlFor="firstname">First Name</label>
        </div>

        <div className="form-field">
          <input type="text" id="lastname" name="lastname" required />
          <label htmlFor="lastname">Last Name</label>
        </div>

        <div className="form-field">
          <input type="email" id="email" name="email" required />
          <label htmlFor="email">Email</label>
        </div>

        <div className="form-field">
          <textarea id="message" name="message" rows="4" required></textarea>
          <label htmlFor="message">Your Message</label>
        </div>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};
