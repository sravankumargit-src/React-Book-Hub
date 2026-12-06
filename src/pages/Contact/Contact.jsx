import { useState, useContext } from "react";
import ToastContext from "../../context/ToastContext.jsx";
import "./Contact.css";

const Contact = () => {
  const { showToast } = useContext(ToastContext);

  // One state variable for each input
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: stop at the first problem
    if (name.trim() === "") {
      setError("Please enter your name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    // Valid. (There is no backend, so we only show a success message.)
    setError("");
    setName("");
    setEmail("");
    setMessage("");
    showToast("Message sent! We will reply soon.");
  };

  return (
    <div className="container section contact">
      <div>
        <h1>Get in touch</h1>
        <p className="contact-text">Have a question or a book suggestion? Send us a message.</p>
        <p>📧 hello@bookhub.example</p>
        <p>📍 Your city, Your country</p>
        <p>🕘 Mon–Fri, 9am–6pm</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;