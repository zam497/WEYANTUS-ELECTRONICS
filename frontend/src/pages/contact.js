// ./pages/contact.js
import React, { useState } from "react";

function Contact() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Comment:", comment);
    setEmail("");    // reset fields
    setPhone("");
    setComment("");
  };

  return (
    <div style={{ textAlign: "centre", marginBottom: "1.5rem", width: "100%", display: "flex", 
    flexDirection: "column"}}>
      <h1>Contact Page</h1>
      <p>Send us your questions about our electronics products:</p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "400px",
          width: "90%",
          margin: "0 auto", 
        }}
      >
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "0.5rem", fontSize: "1rem" }}
        />
        <input
          type="tel"
          placeholder="Your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ padding: "0.5rem", fontSize: "1rem" }}
        />
        <textarea
          placeholder="Your comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          style={{ padding: "0.5rem", fontSize: "1rem", height: "120px" }}
        />
        <button
          type="submit"
          style={{
            padding: "0.5rem",
            fontSize: "1rem",
            background: "#333",
            color: "#fff",
            border: "none",
          }}
        >
          Send
        </button>
      </form>

      {/* Footer */}
      <footer
        style={{
          marginTop: "2rem",
          padding: "1rem",
          width: "100%",
          boxSizing: "border-box",
          background: "#f0f0f0",
          textAlign: "center",
          fontSize: "0.9rem",

        }}
      >
        &copy; 2026 Your Electronics Store. All rights reserved.
      </footer>
    </div>
  );
}

export default Contact;