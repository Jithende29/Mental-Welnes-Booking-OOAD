import Sidebar from '../components/Sidebar';
import './AboutSupport.css';

const AboutSupport = () => {
  return (
    <div className="about-support">
      <Sidebar />
      <div className="main-content">
        <h1>About & Support</h1>
        <div className="about-section">
          <h2>About Mental Wellness Counselling</h2>
          <p>We provide professional counselling services to help you navigate life's challenges. Our experienced counsellors are here to support your mental health journey.</p>
        </div>
        <div className="cards">
          <div className="card">
            <h3>Secure & Confidential</h3>
            <p>Your privacy is our priority. All sessions are confidential and secure.</p>
          </div>
          <div className="card">
            <h3>Professional Support</h3>
            <p>Access to qualified counsellors with years of experience.</p>
          </div>
        </div>
        <div className="contact-section">
          <h2>Contact Support</h2>
          <button className="chat-btn">Chat with AI</button>
          <form className="message-form">
            <textarea placeholder="Send us a message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AboutSupport;