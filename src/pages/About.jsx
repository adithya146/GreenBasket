
import { useState } from 'react';

function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: ''
    });
  }

  return (
    <div className="about-page">

      <section className="about-section">
        <h1>About GreenBasket 🌿</h1>

        <p>
          GreenBasket is an online plant store created to bring
          nature closer to your home. We offer beautiful indoor
          plants that make your surroundings fresh and peaceful.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to encourage people to grow plants,
          create greener spaces and make plant shopping simple.
        </p>

        <h2>Why Choose Us?</h2>

        <ul>
          <li>Beautiful collection of indoor plants</li>
          <li>Affordable prices</li>
          <li>Easy online shopping experience</li>
          <li>Simple plant selection for every home</li>
        </ul>
      </section>

      <section className="contact-section">
        <h2>Contact Us 📩</h2>
        <p>Have questions? Send us a message!</p>

        {submitted ? (
          <h3>Thank you! Your message has been submitted.</h3>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>
          </form>
        )}
      </section>

    </div>
  );
}

export default About;
