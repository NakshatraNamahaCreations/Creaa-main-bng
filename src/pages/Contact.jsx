import { motion } from "framer-motion";
import "./ContactSection.css";
import contactImg from "https://creaaacademy.org/wp-content/uploads/2023/08/contact-us-1024x683-1.png";
import ContactBanner from "../components/ContactBanner";

export default function Contact() {
  return (
    <>
      <ContactBanner/>
    <div className="contact-wrapper">
    
      {/* ----- TOP INFO ROW ----- */}
      <div className="contact-info-row">
        
        {/* Location */}
        <motion.div 
          className="info-box"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="icon"><i className="fas fa-location-arrow"></i></div>
          <h3>Location</h3>
          <p>
            #85/2, 11th 'A' Cross, Balaji Layout,
            Vajarahalli, Kanakapura Main Road,
            Bengaluru - 5600109.
          </p>
        </motion.div>

        {/* Phone */}
        <motion.div 
          className="info-box"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="icon"><i className="icon icon-phone1"></i></div>
          <h3>Phone</h3>
          <p>
            +91 9341228943 <br />
            080 - 41177678
          </p>
        </motion.div>

        {/* Mail */}
        <motion.div 
          className="info-box"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="icon"><i className="far fa-envelope-open"></i></div>
          <h3>Mail Us</h3>
          <p>creaaacademy@gmail.com</p>
        </motion.div>

      </div>

      {/* ----- BOTTOM ROW ----- */}
      <div className="contact-bottom">

        {/* Left Image */}
        <motion.div 
          className="contact-img"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img src={contactImg} alt="contact banner" />
        </motion.div>

        {/* Right Form */}
        <motion.form 
          className="contact-form"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="form-row">
            <div className="field">
              <label>Name</label>
              <input type="text" />
            </div>
            <div className="field">
              <label>Phone Number</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label>Street Address</label>
              <input type="text" />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" />
            </div>
          </div>

          <div className="field full">
            <label>Message</label>
            <textarea rows="5"></textarea>
          </div>

          <button type="submit" className="submit-btn">Submit</button>
        </motion.form>

      </div>

    </div>
    </>
  );
}
