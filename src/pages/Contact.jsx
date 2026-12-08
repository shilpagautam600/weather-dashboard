
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();

  }

  return (

    <section className="panel content contact">

      <p className="eyebrow">
        GET IN TOUCH
      </p>

      <h1>Contact Us</h1>

      <p className="lead">
        Have a question or feedback about SkyCast?
        Send us a message using the form below.
      </p>

      <form onSubmit={handleSubmit}>

        {/* Name field */}

        <div className="field">

          <label htmlFor="name">
            Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

        </div>

        {/* Email field */}

        <div className="field">

          <label htmlFor="email">
            Email
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

        </div>

        {/* Message field */}

        <div className="field">

          <label htmlFor="message">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder="Write your message..."
            required
          />

        </div>

        <button
          type="submit"
          className="primary"
        >
          Send Message
        </button>

        {submitted && (

          <p className="success" role="status">
            Thank you! Your message was recorded
            in this demo.
          </p>

        )}

      </form>

      <p className="note">
        This demonstration form does not send emails
        or store messages on a server.
      </p>

    </section>

  );

}

export default Contact;
