import { motion } from "framer-motion";
import "./ContactSection.css";
import contactImg from "../assets/contact-us.png";
import { FaLocationArrow, FaPhoneAlt, FaEnvelopeOpen } from "react-icons/fa";
import ContactBanner from "../components/ContactBanner";

export default function ContactSection() {
  return (
    <>
      <ContactBanner />

      <div className="contact-wrapper">
        {/* -------- TOP INFO ROW -------- */}
        <div className="contact-info-row">

          {/* LOCATION */}
          <motion.div
            className="info-box"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="icon"><FaLocationArrow /></div>
            <h3>Our Location</h3>
            <p style={{lineHeight:'1.5'}}>
              #85/2, 11th 'A' Cross, Balaji Layout,<br />
              Vajarahalli, Kanakapura Road,<br />
              Bengaluru - 560109.
            </p>
          </motion.div>

          {/* PHONE */}
          <motion.div
            className="info-box"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="icon"><FaPhoneAlt /></div>
            <h3>Call Us</h3>

            <p>
              <a href="tel:+919341228943" className="link-call">
                +91 93412 28943
              </a>
              <br />
              <a href="" className="link-call">
                080 – 41177678
              </a>
            </p>
          </motion.div>

          {/* EMAIL */}
          <motion.div
            className="info-box"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="icon"><FaEnvelopeOpen /></div>
            <h3>Email Us</h3>
            <p>
              <a href="mailto:creaaacademy@gmail.com" className="link-call">
                creaaacademy@gmail.com
              </a>
            </p>
          </motion.div>
        </div>

        {/* -------- BOTTOM SECTION -------- */}
        <div className="contact-bottom">

          {/* LEFT IMAGE */}
          <motion.div
            className="contact-img"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img src={contactImg} alt="Contact" />
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="form-title">Send Us a Message</h2>

            <div className="form-row">
              <div className="field">
                <label>Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>

              <div className="field">
                <label>Phone Number</label>
                <input type="text" placeholder="Enter your phone" />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label>Street Address</label>
                <input type="text" placeholder="Enter address" />
              </div>

              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="field full">
              <label>Message</label>
              <textarea rows="5" placeholder="Write your message..."></textarea>
            </div>

            <button type="submit" className="submit-btn">Submit</button>
          </motion.form>
        </div>
      </div>

      {/* -------- MAP SECTION -------- */}
      <section className="map-section">
        <div className="map-container">
          <iframe
            title="Balaji Layout Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15557.986862995951!2d77.538741!3d12.87575!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3ff516691fb3%3A0x44d266a5bc913030!2sBalaji%20Layout%2C%20Raghuvanahalli!5e0!3m2!1sen!2sin!4v1692439098339"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
