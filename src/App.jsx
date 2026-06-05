import { useEffect, useMemo, useRef, useState } from 'react';
import portfolioPhoto from './assets/tss.jpeg';
import brandLogo from './assets/brand-logo.png';

const themePresets = [
  {
    id: 'dark',
    label: 'Dark',
    swatch: '#6a5cff',
    vars: {
      bg: '#06080f',
      surface: '#0c101b',
      surfaceStrong: '#121726',
      text: '#f4f7ff',
      muted: '#9ca7c4',
    },
  },
  {
    id: 'light',
    label: 'Light',
    swatch: '#f4b740',
    vars: {
      bg: '#f5f7fb',
      surface: '#ffffff',
      surfaceStrong: '#f3f5fb',
      text: '#111827',
      muted: '#4b5563',
    },
  },
  {
    id: 'blue',
    label: 'Blue',
    swatch: '#2d9bff',
    vars: {
      bg: '#081120',
      surface: '#0f1a2e',
      surfaceStrong: '#16243d',
      text: '#ecf5ff',
      muted: '#a1b9d7',
    },
  },
  {
    id: 'green',
    label: 'Green',
    swatch: '#83c442',
    vars: {
      bg: '#08150f',
      surface: '#112117',
      surfaceStrong: '#163022',
      text: '#edf9f2',
      muted: '#a0c9b1',
    },
  },
  {
    id: 'purple',
    label: 'Purple',
    swatch: '#aa53ff',
    vars: {
      bg: '#12091a',
      surface: '#1b1128',
      surfaceStrong: '#271738',
      text: '#f8efff',
      muted: '#c8a8de',
    },
  },
];

function hexToRgba(hex, alpha) {
  const cleanHex = hex.replace('#', '');
  const fullHex = cleanHex.length === 3
    ? cleanHex
      .split('')
      .map((char) => `${char}${char}`)
      .join('')
    : cleanHex;
  const int = Number.parseInt(fullHex, 16);
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const projects = [
  { id: 'home', label: 'Home', description: 'Welcome landing page with quick links to all projects.' },
  { id: 'portfolio', label: 'Portfolio', description: 'View my personal profile, skills, and contact details.' },
  { id: 'login', label: 'Login', description: 'Simple login form with validation.' },
  { id: 'registration', label: 'Registration', description: 'Register with email, password, and confirm password.' },
  { id: 'stopwatch', label: 'Stopwatch', description: 'Start, stop, and reset a timer.' },
  { id: 'counter', label: 'Counter', description: 'Increment, decrement, and reset values.' },
  { id: 'theme-toggle', label: 'Theme Toggle', description: 'Dynamic theme switching with multiple presets.' },
  { id: 'palindrome', label: 'Palindrome Checker', description: 'Check whether text is a palindrome.' },
  { id: 'armstrong', label: 'Armstrong Checker', description: 'Check whether a number is an Armstrong number.' },
  { id: 'calculator', label: 'Scientific Calculator', description: 'Calculate expressions with scientific functions.' },
  { id: 'maps', label: 'Google Maps API', description: 'Load a map preview with simple lookup.' },
  { id: 'weather', label: 'Weather API', description: 'Fetch live weather with a public API.' },
];

const experienceItems = [
  {
    role: 'Portfolio Website',
    company: 'React + Vite',
    duration: 'Featured Project',
    description:
      'Designed and built a responsive personal portfolio with modern UI sections for about, projects, skills, and contact details.',
  },
  {
    role: 'Weather App',
    company: 'Open-Meteo API',
    duration: 'API Project',
    description:
      'Created a live weather search tool using geocoding and forecast APIs to display real-time city weather information.',
  },
  {
    role: 'Utility Toolkit',
    company: 'React Components',
    duration: 'Practice Project',
    description:
      'Built interactive mini-projects like stopwatch, counter, palindrome checker, calculator, and maps demo to strengthen React fundamentals.',
  },
  {
    role: 'Clone Website',
    company: 'Frontend Project',
    duration: 'UI Build',
    description:
      'Developed a clone website inspired by a real product layout, focusing on responsive sections, reusable components, and clean visual structure.',
  },
  {
    role: 'E-commerce Website',
    company: 'Shopping Platform UI',
    duration: 'Web Project',
    description:
      'Built an e-commerce interface with product sections, pricing layouts, call-to-action buttons, and a mobile-friendly shopping experience.',
  },
];

const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'REST APIs', 'Express', 'Authentication'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Vite', 'Postman', 'Figma', 'Deployment'],
  },
];

function App() {
  const [selected, setSelected] = useState('home');
  const [activeTheme, setActiveTheme] = useState('dark');
  const [accentColor, setAccentColor] = useState('#6a5cff');

  useEffect(() => {
    const selectedTheme = themePresets.find((preset) => preset.id === activeTheme) || themePresets[0];
    const root = document.documentElement;
    root.dataset.theme = activeTheme;
    root.style.setProperty('--bg', selectedTheme.vars.bg);
    root.style.setProperty('--surface', selectedTheme.vars.surface);
    root.style.setProperty('--surface-strong', selectedTheme.vars.surfaceStrong);
    root.style.setProperty('--text', selectedTheme.vars.text);
    root.style.setProperty('--muted', selectedTheme.vars.muted);
    root.style.setProperty('--accent', accentColor);
    root.style.setProperty('--accent-soft', hexToRgba(accentColor, 0.16));
    root.style.setProperty('--border', hexToRgba(accentColor, 0.28));
  }, [activeTheme, accentColor]);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selected) || projects[0],
    [selected]
  );

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <div className="topbar-logo" aria-label="Profile logo">
          <img src={brandLogo} alt="Tarun Srivastava logo" className="topbar-logo-image" />
        </div>
        <div className="brand-group">
          <h1>React Toolkit &amp; Portfolio</h1>
          <p>React toolkit and portfolio project library.</p>
        </div>
        <button
          className="theme-switch"
          onClick={() => setActiveTheme(activeTheme === 'dark' ? 'light' : 'dark')}
        >
          {activeTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <nav className="project-row">
        {projects.map((project) => (
          <button
            key={project.id}
            className={project.id === selected ? 'active' : ''}
            onClick={() => setSelected(project.id)}
          >
            {project.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        <header className="app-header">
          <div>
            <h2>{selectedProject.label}</h2>
            <p>{selectedProject.description}</p>
          </div>
          {selected !== 'home' && (
            <button className="back-button" onClick={() => setSelected('home')}>
              Back to Home
            </button>
          )}
        </header>

        <section className="app-panel">
          {renderSection(selected, setSelected, activeTheme, setActiveTheme, accentColor, setAccentColor)}
        </section>
      </main>

      <footer className="app-footer">
        <div className="footer-copy">
          <strong>Get In Touch</strong>
          <p>Have a project in mind? Let&apos;s work together.</p>
        </div>
        <form className="footer-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Your Name
            <input type="text" placeholder="Enter your name" aria-label="Your name" />
          </label>
          <label>
            Your Email
            <input type="email" placeholder="Enter your email" aria-label="Your email" />
          </label>
          <label>
            Your Message
            <textarea placeholder="Tell me about your project..." aria-label="Your message" rows={5} />
          </label>
          <button type="submit" className="footer-submit">
            Send Message
          </button>
        </form>
        <div className="footer-links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            aria-label="GitHub"
            title="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>
      </footer>
    </div>
  );
}

function renderSection(selected, onNavigate, activeTheme, onThemeChange, accentColor, onAccentColorChange) {
  switch (selected) {
    case 'home':
      return <Home onNavigate={onNavigate} />;
    case 'portfolio':
      return <Portfolio />;
    case 'login':
      return <LoginForm />;
    case 'registration':
      return <RegistrationForm />;
    case 'stopwatch':
      return <Stopwatch />;
    case 'counter':
      return <Counter />;
    case 'theme-toggle':
      return (
        <ThemeToggle
          activeTheme={activeTheme}
          onThemeChange={onThemeChange}
          accentColor={accentColor}
          onAccentColorChange={onAccentColorChange}
        />
      );
    case 'palindrome':
      return <PalindromeChecker />;
    case 'armstrong':
      return <ArmstrongChecker />;
    case 'calculator':
      return <ScientificCalculator />;
    case 'maps':
      return <GoogleMapsDemo />;
    case 'weather':
      return <WeatherApp />;
    default:
      return <Home onNavigate={onNavigate} />;
  }
}

function ThemeToggle({ activeTheme, onThemeChange, accentColor, onAccentColorChange }) {
  const currentTheme = themePresets.find((preset) => preset.id === activeTheme) || themePresets[0];

  return (
    <div className="theme-toggle-demo">
      <section className="theme-current-card">
        <h3>Current Theme: {currentTheme.label}</h3>
        <p>This box changes appearance based on the selected theme.</p>
        <div className="theme-preview-buttons">
          <button type="button">Primary Button</button>
          <button type="button" className="secondary">
            Secondary Button
          </button>
        </div>
      </section>

      <section className="theme-picker">
        <h3>Select Theme:</h3>
        <div className="theme-options">
          {themePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`theme-option ${preset.id === activeTheme ? 'active' : ''}`}
              onClick={() => onThemeChange(preset.id)}
            >
              <span className="theme-dot" style={{ backgroundColor: preset.swatch }} />
              {preset.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="theme-quick-toggle"
          onClick={() => onThemeChange(activeTheme === 'dark' ? 'light' : 'dark')}
        >
          Toggle Dark/Light
        </button>
      </section>

      <section className="accent-picker">
        <h3>Custom Accent Color:</h3>
        <div className="accent-control">
          <input
            type="color"
            value={accentColor}
            aria-label="Pick accent color"
            onChange={(event) => onAccentColorChange(event.target.value)}
          />
          <span>{accentColor.toUpperCase()}</span>
        </div>
        <button type="button" className="accent-demo-button">
          Button with Custom Color
        </button>
      </section>
    </div>
  );
}

function Home({ onNavigate }) {
  return (
    <div className="home-view">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">Welcome</span>
          <p>
            Explore the login flow, sign-up form, utilities, and API demos right from here.
            Use the buttons below to open any project instantly.
          </p>
        </div>
        <div className="hero-actions">
          <button className="hero-button" type="button" onClick={() => onNavigate('login')}>
            Open Login
          </button>
          <button className="hero-button secondary" type="button" onClick={() => onNavigate('portfolio')}>
            View Portfolio
          </button>
        </div>
      </section>

      <section className="project-list" id="projects">
        <h3>My Projects</h3>
        <div className="project-tiles">
          {projects.slice(2).map((project) => (
            <button key={project.id} className="project-tile" type="button" onClick={() => onNavigate(project.id)}>
              <strong>{project.label}</strong>
              <span>{project.description}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-summary">
        <div className="summary-card">
          <h3>All projects in one place</h3>
          <p>Login, registration, stopwatch, counter, palindrome checker, Armstrong checker, scientific calculator, maps, and weather apps.</p>
        </div>
        <div className="summary-card highlight">
          <h3>Built for portfolio</h3>
          <p>Each component is interactive, mobile friendly, and easy to explore.</p>
        </div>
      </section>

      <section className="contact-section" id="portfolio">
        <h3>Portfolio preview</h3>
        <p>Switch to the Portfolio tab to view personal details, skills, and contact info.</p>
      </section>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="portfolio-page">
      <section className="portfolio-section">
        <div className="section-heading">
          <h3>Tarun Srivastava</h3>
          <span />
        </div>

        <div className="portfolio-layout">
          <aside className="profile-column">
            <article className="profile-photo-card">
              <img src={portfolioPhoto} alt="Tarun Srivastava portrait" className="profile-photo" />
            </article>

            <article className="contact-info-card">
              <h4>Contact Info</h4>
              <div className="contact-info-list">
                <p>Prayagraj, up</p>
                <p>tarunsrivastava222006@gmail.com</p>
                <p>7376690248</p>
              </div>
            </article>
          </aside>

          <div className="content-column">
            <article className="intro-panel">
              <h4>Who I Am</h4>
              <p>
                Hi, I&apos;m <strong>Tarun Srivastava</strong>, a Computer Science student and aspiring software
                developer. I build user-friendly web applications using <strong>React, Java, and JavaScript</strong>,
                focusing on practical and efficient solutions.
              </p>
              <p>
                I&apos;m passionate about learning, problem-solving, and growing as a developer.
              </p>
            </article>

            <section className="experience-panel">
              <h4>Projects</h4>
              <div className="experience-list">
                {experienceItems.map((item) => (
                  <article key={item.role} className="experience-card">
                    <div className="experience-meta">
                      <div>
                        <h5>{item.role}</h5>
                        <strong>{item.company}</strong>
                      </div>
                      <span>{item.duration}</span>
                    </div>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="section-heading">
          <h3>Skills & Technologies</h3>
          <span />
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-group-card">
              <h4>{group.title}</h4>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      return;
    }
    setMessage(`Welcome back, ${email.split('@')[0] || 'user'}!`);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>
        Email
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button type="submit">Login</button>
      {message && <p className="status-text">{message}</p>}
    </form>
  );
}

function RegistrationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !email || !password || !confirm) {
      setMessage('Please complete all fields.');
      return;
    }
    if (password !== confirm) {
      setMessage('Passwords do not match.');
      return;
    }
    setMessage(`Registered ${name}! Welcome to ReactLab.`);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>
        Full Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Jane Doe"
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create a password"
        />
      </label>

      <label>
        Confirm Password
        <input
          type="password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          placeholder="Repeat password"
        />
      </label>

      <button type="submit">Register</button>
      {message && <p className="status-text">{message}</p>}
    </form>
  );
}

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setTime((current) => current + 10);
      }, 10);
    }
    return () => window.clearInterval(intervalRef.current);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div className="project-panel stopwatch-panel">
      <div className="stopwatch-illustration" aria-hidden="true">
        <span className="stopwatch-crown" />
        <span className="stopwatch-knob left" />
        <span className="stopwatch-knob right" />
        <div className="stopwatch-face">
          <span className="stopwatch-hand" />
        </div>
      </div>
      <div className="stopwatch-display">{formatTime(time)}</div>
      <div className="button-row stopwatch-buttons">
        <button onClick={() => setRunning(true)} disabled={running}>
          Start
        </button>
        <button onClick={() => setRunning(false)} disabled={!running}>
          Stop
        </button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

function formatTime(milliseconds) {
  const mins = String(Math.floor(milliseconds / 60000)).padStart(2, '0');
  const secs = String(Math.floor((milliseconds % 60000) / 1000)).padStart(2, '0');
  const millis = String(milliseconds % 1000).padStart(3, '0');
  return `${mins}:${secs}.${millis}`;
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="project-panel">
      <div className="counter-display">{count}</div>
      <div className="button-row">
        <button onClick={() => setCount((prev) => prev - 1)}>-</button>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

function PalindromeChecker() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState('');

  const checkPalindrome = () => {
    const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!normalized) {
      setResult('Enter text to check.');
      return;
    }
    const isPalindrome = normalized === [...normalized].reverse().join('');
    setResult(isPalindrome ? 'This text is a palindrome.' : 'Not a palindrome.');
  };

  return (
    <div className="project-panel">
      <label>
        Enter text
        <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="racecar" />
      </label>
      <button onClick={checkPalindrome}>Check</button>
      {result && <p className="status-text">{result}</p>}
    </div>
  );
}

function ArmstrongChecker() {
  const [number, setNumber] = useState('');
  const [armstrongResult, setArmstrongResult] = useState('');

  const checkArmstrong = () => {
    const value = Number(number);
    if (!Number.isFinite(value) || value < 0) {
      setArmstrongResult('Enter a valid positive number.');
      return;
    }
    const digits = String(value).split('').map(Number);
    const power = digits.length;
    const sum = digits.reduce((acc, digit) => acc + digit ** power, 0);
    setArmstrongResult(sum === value ? `${value} is an Armstrong number.` : `${value} is not an Armstrong number.`);
  };

  return (
    <div className="project-panel">
      <section className="panel-box">
        <h3>Armstrong Checker</h3>
        <label>
          Number
          <input
            type="number"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            placeholder="153"
          />
        </label>
        <button onClick={checkArmstrong}>Check Armstrong</button>
        {armstrongResult && <p className="status-text">{armstrongResult}</p>}
      </section>
    </div>
  );
}

function ScientificCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const appendValue = (value) => {
    setResult('');
    setExpression((current) => `${current}${value}`);
  };

  const clearExpression = () => {
    setExpression('');
    setResult('');
  };

  const deleteLast = () => {
    setResult('');
    setExpression((current) => current.slice(0, -1));
  };

  const toggleSign = () => {
    setResult('');
    setExpression((current) => {
      if (!current) {
        return '-';
      }
      return current.startsWith('-') ? current.slice(1) : `-${current}`;
    });
  };

  const calculateResult = () => {
    if (!expression.trim()) {
      setResult('Enter an expression.');
      return;
    }

    try {
      const normalized = expression
        .replace(/\s+/g, '')
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/(\d+(\.\d+)?)%/g, '($1/100)');

      const evaluated = Function(`"use strict"; return (${normalized});`)();
      if (!Number.isFinite(evaluated)) {
        setResult('Invalid calculation.');
        return;
      }

      const value = `${evaluated}`;
      setResult(value);
      setExpression(value);
    } catch (error) {
      setResult('Invalid expression.');
    }
  };

  const calculatorKeys = [
    { label: 'C', action: 'clear', type: 'fn' },
    { label: 'DEL', action: 'delete', type: 'fn' },
    { label: '%', action: 'append', value: '%', type: 'fn' },
    { label: '÷', action: 'append', value: '÷', type: 'operator' },
    { label: '7', action: 'append', value: '7' },
    { label: '8', action: 'append', value: '8' },
    { label: '9', action: 'append', value: '9' },
    { label: '×', action: 'append', value: '×', type: 'operator' },
    { label: '4', action: 'append', value: '4' },
    { label: '5', action: 'append', value: '5' },
    { label: '6', action: 'append', value: '6' },
    { label: '−', action: 'append', value: '−', type: 'operator' },
    { label: '1', action: 'append', value: '1' },
    { label: '2', action: 'append', value: '2' },
    { label: '3', action: 'append', value: '3' },
    { label: '+', action: 'append', value: '+', type: 'operator' },
    { label: '+/-', action: 'toggle', type: 'fn' },
    { label: '0', action: 'append', value: '0', span: 'double' },
    { label: '.', action: 'append', value: '.' },
    { label: '=', action: 'calculate', type: 'equals' },
  ];

  const onKeyPress = (key) => {
    if (key.action === 'append') appendValue(key.value);
    if (key.action === 'clear') clearExpression();
    if (key.action === 'delete') deleteLast();
    if (key.action === 'toggle') toggleSign();
    if (key.action === 'calculate') calculateResult();
  };

  return (
    <div className="project-panel scientific-calculator android-calculator">
      <section className="panel-box calculator-shell android-shell">
        <div className="android-display">
          <p className="display-expression">{expression || '0'}</p>
          {result && <p className="display-result">= {result}</p>}
        </div>
        <div className="calculator-keypad">
          {calculatorKeys.map((key) => (
            <button
              key={key.label}
              type="button"
              className={`calc-key ${key.type ? `key-${key.type}` : ''} ${key.span ? `key-${key.span}` : ''}`}
              onClick={() => onKeyPress(key)}
            >
              {key.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function GoogleMapsDemo() {
  const [location, setLocation] = useState('New York, NY');
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const iframeUrl = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(location)}`
    : `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`;

  return (
    <div className="project-panel">
      <label>
        Search location
        <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Tokyo, Japan" />
      </label>
      <p className="help-text">
        {apiKey
          ? 'Google Maps Embed API is enabled with your API key.'
          : 'No Google Maps API key found. Showing a public map preview instead.'}
      </p>
      <div className="map-frame">
        <iframe
          title="Google Maps Preview"
          src={iframeUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}

function WeatherApp() {
  const [city, setCity] = useState('San Francisco');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        setError('City not found.');
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh`
      );
      const weatherJson = await weatherRes.json();
      if (!weatherJson.current_weather) {
        setError('Unable to load weather data.');
        return;
      }

      setWeather({
        city: `${name}, ${country}`,
        temperature: weatherJson.current_weather.temperature,
        windspeed: weatherJson.current_weather.windspeed,
        weathercode: weatherJson.current_weather.weathercode,
      });
    } catch (err) {
      setError('Weather API error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="project-panel">
      <label>
        City
        <input value={city} onChange={(event) => setCity(event.target.value)} placeholder="London" />
      </label>
      <button onClick={fetchWeather} disabled={loading}>
        {loading ? 'Loading…' : 'Get Weather'}
      </button>
      {error && <p className="status-text error">{error}</p>}
      {weather && (
        <div className="weather-card">
          <h3>{weather.city}</h3>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind speed: {weather.windspeed} km/h</p>
          <p>Weather code: {weather.weathercode}</p>
        </div>
      )}
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.11-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.21 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.94 8.5A1.56 1.56 0 1 1 6.93 5.38 1.56 1.56 0 0 1 6.94 8.5ZM8.3 10.09V19H5.57v-8.91H8.3Zm4.36 0v1.22h.04c.38-.72 1.3-1.48 2.68-1.48 2.87 0 3.4 1.95 3.4 4.48V19h-2.72v-4.14c0-.99-.02-2.26-1.33-2.26-1.33 0-1.54 1.08-1.54 2.19V19h-2.73v-8.91h2.2Z"
      />
    </svg>
  );
}

export default App;
