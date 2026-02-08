import "./index.css";
import profileImg from "../assets/Suji.jpeg";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


const Index = () => {
  return (
    <>
      {/* NAVBAR */}
      <header>
        <div className="logo">SUJITHA K</div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>

        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-box">
          <img src={profileImg} alt="Profile" />
          <h1>
            Hi, I'm <span>Sujitha </span>
          </h1>
          <h2>Frontend Developer</h2>
          <p>
            I am an enthusiastic Frontend Developer skilled in HTML, CSS, JavaScript, and React. I focus on building clean, responsive, and interactive web applications. As a quick learner, I am always excited to explore new tools and frameworks to enhance user experience.
          </p>
          <div className="buttons">
            <a href="/SUJITHA K Resume.pdf" className="btn" type="download">View My Resume</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
        </div>
      </section>
      <div
        className="icons"
        data-aos="flip-down"
        data-aos-duration="1000"
        data-aos-delay="1200"
      >
        <a
          href="https://github.com/sujithabca"
          target="_blank"
          rel="noreferrer"

        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/sujitha-k-57665a30a/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>
      </div>

      {/* ABOUT */}
      <section id="about">
        <h2 className="title">About Me</h2>
        <div className="glass about">
          <div className="about-container">
            <p><strong>Name:</strong> Sujitha K</p>
            <p><strong>Email:</strong> 52574suji@gmail.com</p>
            <p><strong>Phone:</strong> +91 8825662810</p>
            <p><strong>Location:</strong> Bangalore, India</p>
            <p><strong>Role:</strong> Frontend Developer</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <h2 className="title">Skills</h2>
        <div className="skills">
          <div className="glass skill-box">
            <h3>HTML</h3>
            <p>I have a strong understanding of HTML5 and use semantic elements to build well-structured and accessible web pages. I focus on creating clean, SEO-friendly markup that improves readability and performance. I ensure proper use of tags and layout structure to support responsive and user-friendly designs.</p>
          </div>
          <div className="glass skill-box">
            <h3>CSS</h3>
            <p>I have strong knowledge of CSS for designing visually appealing and responsive web interfaces. I use Flexbox and Grid to create well-structured layouts and ensure cross-device compatibility. I focus on clean styling, consistent spacing, and modern UI practices to enhance user experience. I also have experience in building responsive designs that adapt smoothly to different screen sizes.</p>
          </div>
          <div className="glass skill-box">
            <h3>JavaScript</h3>
            <p>I have a solid understanding of JavaScript fundamentals and use it to create dynamic and interactive web applications. I am experienced in DOM manipulation, event handling, and form validation. I can implement basic logic, handle user interactions, and improve website functionality while ensuring a smooth user experience. I am continuously improving my JavaScript skills by building real-time projects.</p>
          </div>
          <div className="glass skill-box">
            <h3>React js</h3>
            <p>I have hands-on experience in building responsive and interactive web applications using React JS. I am familiar with JSX, functional components, props and state, and React Hooks for managing application logic and UI behavior. I can create reusable components, implement basic routing using React Router, and integrate APIs to display dynamic data. I focus on writing clean code and designing user-friendly interfaces that work well across different devices.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <h2 className="title">Projects</h2>
        <div className="projects">
          <div className="glass project-box">
            <h3>
              <a href="https://studentsresultmanagement.netlify.app/">Student Result Management System</a>
            </h3>
            <p>The main goal of this system is to provide an easy-to-use and fully digital result generation tool for educational stakeholders — minimizing manual calculations, saving time, and improving accuracy in publishing student academic results.</p>
          </div>
          <div className="glass project-box">
            <h3>
              <a href="https://quizzgamebysuji.netlify.app/">Quiz Game</a>
            </h3>
            <p>The goal of this project is to provide an accessible, easy-to-use quiz platform that helps users test their knowledge, improve learning outcomes, and enjoy gamified learning.</p>
          </div>
        </div>
      </section>
      {/*Education*/}
      <section id="education">
        <h2 class="title">Education</h2>

        <div class="education-container">
          <div class="education-box">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p><strong>College:</strong> Government Arts & Science College for Women</p>
            <p><strong>Year:</strong> 2022 – 2025 | <strong>CGPA:</strong> 7.1 / 10</p>
            <p><strong>Location:</strong> Dharmapuri, Tamil Nadu</p>
          </div>

          <div class="education-box">
            <h3>Higher Secondary Certificate (HSC)</h3>
            <p><strong>School:</strong> Government Higher Secondary School</p>
            <p><strong>Year:</strong> 2020 – 2022 | <strong>Percentage:</strong> 70%</p>
            <p><strong>Location:</strong> Indur, Dharmapuri</p>
          </div>

          <div class="education-box">
            <h3>Secondary School Leaving Certificate (SSLC)</h3>
            <p><strong>School:</strong> Government Girls High School</p>
            <p><strong>Year:</strong> 2019 – 2020 | <strong>Percentage:</strong> 75%</p>
            <p><strong>Location:</strong> Indur, Dharmapuri</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
  <h2 className="title">Contact Me</h2>

  <form
    className="glass contact"
    action="https://formsubmit.co/52574suji@gmail.com"
    method="POST"
  >
    <input type="text" name="name" placeholder="Your Name" required />
    <input type="email" name="email" placeholder="Email" required />
    <textarea
      name="message"
      rows="4"
      placeholder="Your Message"
      required
    ></textarea>

    <input type="hidden" name="_subject" value="New Contact Message" />
    <input type="hidden" name="_captcha" value="false" />

    <button type="submit" action="https://formsubmit.co/52574suji@gmail.com"
    method="POST">Send Message</button>
  </form>
</section>
    </>
  );
};

export default Index;
