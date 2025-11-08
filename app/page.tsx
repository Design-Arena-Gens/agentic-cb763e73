export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="container">
          <div className="nav-content">
            <div className="logo">AI Startup</div>
            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Transform Your Business with AI</h1>
            <p>Harness the power of artificial intelligence to automate, optimize, and scale your operations like never before.</p>
            <a href="#contact" className="cta-button">Get Started</a>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>Our AI models process data at unprecedented speeds, delivering insights in real-time to keep you ahead of the competition.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Precision Accuracy</h3>
              <p>State-of-the-art machine learning algorithms ensure the highest accuracy in predictions and decision-making.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Enterprise Security</h3>
              <p>Bank-level encryption and compliance with industry standards keep your data safe and secure at all times.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Advanced Analytics</h3>
              <p>Turn raw data into actionable insights with our powerful analytics dashboard and reporting tools.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Seamless Integration</h3>
              <p>Connect with your existing tools and workflows through our comprehensive API and integration partners.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Continuous Learning</h3>
              <p>Our AI models continuously improve and adapt to your specific needs, getting smarter over time.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of companies already using our AI platform</p>
          <a href="mailto:hello@aistartup.com" className="cta-button">Contact Us</a>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 AI Startup. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
