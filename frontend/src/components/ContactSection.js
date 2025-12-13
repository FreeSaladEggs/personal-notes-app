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
    <section className="mt-5 mb-4">
      <div className="rule-bar-thick"></div>
      <div className="container">
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          <div className="card-header">
            <h2>Get In Touch</h2>
          </div>
          <div className="card-body">
            <p className="mb-4" style={{maxWidth: 'var(--line-length)'}}>
              Have a question, feedback, or want to collaborate? I'd love to hear from you! 
              Send me a message and I'll get back to you as soon as possible.
            </p>
            
            <form onSubmit={submit}>
              <div className="grid grid-cols-2" style={{gap: '1.5rem'}}>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    placeholder="Flen L Fouleni"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    placeholder="flen@fouleni.com"
                    value={email}
                    onChange={(e) => setMail(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Your Message</label>
                <textarea
                  placeholder="Tell me what's on your mind..."
                  rows="6"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-textarea"
                  required
                />
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="rule-bar"></div>
    </section>
  );
}

export default ContactSection;
