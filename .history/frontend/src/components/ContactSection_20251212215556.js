import { useState } from "react";

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setMail] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    alert("Message sent!");
    setName("");
    setMail("");
    setMessage("");
  };

  return (
    <div className="contact-box">
      <h2>Contact Me</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Your email"
          value={email}
          onChange={(e) => setMail(e.target.value)}
        />

        <textarea
          placeholder="Your message"
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button>Send Message</button>
      </form>
    </div>
  );
}

export default ContactSection;
