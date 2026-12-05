import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/projects`)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error('Error fetching projects:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      await axios.post(`${API_URL}/contact`, formData);
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Failed to send message.');
    }
  };

  return (
    <div className="container">
      <header className="hero">
        <h1>Alex Dev</h1>
        <p>Full-Stack Developer building scalable web applications.</p>
        <div className="skills">
          {['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'SQL'].map((skill) => (
            <span key={skill} className="badge">{skill}</span>
          ))}
        </div>
      </header>

      <section className="projects-section">
        <h2>Featured Projects</h2>
        <div className="grid">
          {projects.map((proj) => (
            <div key={proj._id} className="card">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <div className="tech-list">
                {proj.techStack.map((tech, idx) => <span key={idx}>{tech}</span>)}
              </div>
              <div className="links">
                {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
                {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noreferrer">Live Demo</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <h2>Contact Me</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          />
          <button type="submit">Send Message</button>
          {status && <p className="status">{status}</p>}
        </form>
      </section>
    </div>
  );
}