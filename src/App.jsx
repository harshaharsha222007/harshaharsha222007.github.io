
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2>Harsha.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#workflow">Workflow</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="home">
        <div className="home-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>Hi, I'm <span>Harsha</span></h1>

          <h2>Computer Science Student</h2>

          <p>
            I am passionate about technology, programming,
            data analysis and web development. I enjoy learning
            new technologies and building practical projects.
          </p>

          <a href="#projects" className="btn">
            Explore My Work
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am pursuing my degree at SRM Institute of Science
          and Technology. I am interested in software development,
          data analysis and DevOps technologies.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="skills-list">
          <span>Python</span>
          <span>SQL</span>
          <span>C</span>
          <span>React</span>
          <span>Git & GitHub</span>
          <span>Docker</span>
          <span>GitHub Actions</span>
          <span>YAML</span>
          <span>CI/CD</span>
          <span>Workflow Automation</span>
          <span>NGINX</span>
        </div>
      </section>

      {/* Projects Section */}
      {/* GitHub Actions Workflow Section */}
<section id="workflow" className="section">
  <h2>GitHub Actions & Workflow Automation</h2>

  <p>
    Learned to create automated workflows using GitHub Actions.
    Practised workflow triggers, jobs, steps, actions,
    permissions, and automated build and deployment.
  </p>

  <div className="skills-list">
    <span>name</span>
    <span>on</span>
    <span>push</span>
    <span>pull_request</span>
    <span>branches</span>
    <span>workflow_dispatch</span>
    <span>jobs</span>
    <span>runs-on</span>
    <span>steps</span>
    <span>uses</span>
    <span>with</span>
    <span>needs</span>
    <span>permissions</span>
    <span>concurrency</span>
  </div>
</section>
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="project-card">
          <h3>Exploratory Data Analysis</h3>
          <p>
            Analysed customer order data using Python,
            Pandas, NumPy and Matplotlib.
          </p>
        </div>

        <div className="project-card">
          <h3>Dockerized EDA Project</h3>
          <p>
            Containerized the EDA application using Docker
            and automated image building with GitHub Actions.
          </p>
        </div>

        <div className="project-card">
          <h3>React and NGINX</h3>
          <p>
            Worked on deploying a React application using
            Docker and a separate NGINX configuration.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Let's connect and learn together!</p>
        <a href="https://github.com/harshaharsha222007">
          Visit My GitHub
        </a>
      </section>

      <footer>
        <p>© 2026 Harsha. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
