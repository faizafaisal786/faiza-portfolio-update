const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const themeToggle = document.getElementById('themeToggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    const nextTheme = isLight ? 'dark' : 'light';
    themeToggle.textContent = isLight ? '☾' : '☼';
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    themeToggle.title = `Switch to ${nextTheme} theme`;

    if (themeColor) {
      themeColor.content = isLight ? '#F5F3EE' : '#0B0B0B';
    }
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const chatLauncher = document.getElementById('chatLauncher');
const chatPanel = document.getElementById('portfolioChat');
const chatClose = document.getElementById('chatClose');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

function setChatOpen(isOpen) {
  if (!chatLauncher || !chatPanel) {
    return;
  }

  chatPanel.hidden = !isOpen;
  chatLauncher.setAttribute('aria-expanded', String(isOpen));

  if (isOpen && chatInput) {
    chatInput.focus();
  }
}

function addChatMessage(message, isUser, link) {
  if (!chatMessages) {
    return;
  }

  const paragraph = document.createElement('p');
  paragraph.className = `chat-message ${isUser ? 'chat-message-user' : 'chat-message-assistant'}`;
  paragraph.append(document.createTextNode(message));

  if (link) {
    const anchor = document.createElement('a');
    anchor.href = link.href;
    anchor.textContent = link.label;
    if (link.external) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    paragraph.append(anchor);
  }

  chatMessages.append(paragraph);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getPortfolioAnswer(question) {
  const query = question.toLowerCase();
  const includesAny = (...keywords) => keywords.some((keyword) => query.includes(keyword));

  if (includesAny('experience', 'career', 'job', 'role', 'tajurba', 'anubhav', 'aivized', 'nexe-agent', 'internship')) {
    return {
      text: 'Faiza’s experience includes Operations & Team Manager at AIVized, Growth Executive Intern at Nexe-Agent, and independent software and web development.',
    };
  }

  if (includesAny('awaamflow')) {
    return {
      text: 'AwaamFlow is a community service project focused on connecting people with local services. View its source: ',
      link: { href: 'https://github.com/faizafaisal786/awaamflow', label: 'AwaamFlow on GitHub', external: true },
    };
  }

  if (includesAny('khidmat')) {
    return {
      text: 'Khidmat is a local services assistant project. View its source: ',
      link: { href: 'https://github.com/faizafaisal786/Ai-seekho', label: 'Khidmat on GitHub', external: true },
    };
  }

  if (includesAny('chatbot', 'knowledge', 'search')) {
    return {
      text: 'The Knowledge-Powered Chatbot is a project exploration. Browse the public repositories: ',
      link: { href: 'https://github.com/faizafaisal786?tab=repositories', label: 'Faiza’s GitHub repositories', external: true },
    };
  }

  if (includesAny('automation', 'lead research', 'lead generation')) {
    return {
      text: 'The workflow automation project explores structured business processes and lead research. View its source: ',
      link: { href: 'https://github.com/faizafaisal786/AI-Automation-Dashboard', label: 'Automation dashboard on GitHub', external: true },
    };
  }

  if (includesAny('project', 'projects', 'repository', 'repositories', 'repo', 'repos', 'kaam', 'work')) {
    return {
      text: 'Selected work includes AwaamFlow, Khidmat, a knowledge-powered chatbot, and workflow automation. Browse the project cards: ',
      link: { href: '#work', label: 'See selected work' },
    };
  }

  if (includesAny('github')) {
    return {
      text: 'Open Faiza’s GitHub profile: ',
      link: { href: 'https://github.com/faizafaisal786', label: 'GitHub profile', external: true },
    };
  }

  if (includesAny('skill', 'skills', 'technology', 'technologies', 'stack', 'tools', 'tech', 'programming', 'python', 'fastapi', 'react', 'typescript', 'docker', 'kubernetes')) {
    return {
      text: 'Her toolkit includes Python, FastAPI, React, Next.js, TypeScript, Tailwind CSS, REST APIs, SQL and NoSQL databases, Docker, Kubernetes, Git, and workflow automation.',
    };
  }

  if (includesAny('education', 'course', 'courses', 'study', 'learning', 'training', 'taleem', 'shiksha')) {
    return {
      text: 'Her learning includes Panaversity’s Agent Factory, computing studies through the Governor Sindh Initiative, and continuing professional technology training.',
    };
  }

  if (includesAny('resume', 'résumé', 'cv')) {
    return {
      text: 'Open Faiza’s résumé here: ',
      link: { href: 'assets/Faiza-Faisal-Resume.pdf', label: 'View résumé' },
    };
  }

  if (includesAny('contact', 'email', 'reach', 'connect', 'rabta', 'sampark')) {
    return {
      text: 'You can contact Faiza by email at ',
      link: { href: 'mailto:faizafaysalgenda@gmail.com', label: 'faizafaysalgenda@gmail.com' },
    };
  }

  if (includesAny('language', 'languages', 'urdu', 'english')) {
    return { text: 'Faiza speaks Urdu (native) and English (professional).' };
  }

  if (includesAny('social', 'linkedin', 'instagram', 'facebook')) {
    return { text: 'Links to Faiza’s social profiles are listed in the contact section.' };
  }

  if (includesAny('location', 'where', 'city', 'karachi', 'kahan')) {
    return { text: 'Faiza is based in Karachi, Pakistan.' };
  }

  if (includesAny('free', 'cost', 'price', 'paid', 'hosting')) {
    return {
      text: 'This portfolio and its question guide are static and need no paid service or API key. Hosting providers may apply their own free-tier limits.',
    };
  }

  if (includesAny('about', 'who', 'faiza', 'intro', 'kaun')) {
    return {
      text: 'Faiza Faisal is a Karachi-based software and web developer focused on full-stack applications, workflow tools, and practical digital experiences.',
    };
  }

  return {
    text: 'I can help with Faiza’s projects, skills, experience, education, location, résumé, or contact details. Try one of the suggested questions.',
  };
}

if (chatLauncher && chatPanel) {
  chatLauncher.addEventListener('click', () => {
    setChatOpen(chatPanel.hidden);
  });
}

if (chatClose) {
  chatClose.addEventListener('click', () => {
    setChatOpen(false);
    chatLauncher?.focus();
  });
}

if (chatForm && chatInput) {
  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = chatInput.value.trim();

    if (!question) {
      return;
    }

    addChatMessage(question, true);
    chatInput.value = '';
    const answer = getPortfolioAnswer(question);
    addChatMessage(answer.text, false, answer.link);
  });
}

document.querySelectorAll('.chat-prompts [data-question]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!(chatInput instanceof HTMLInputElement) || !chatForm) {
      return;
    }

    chatInput.value = button.getAttribute('data-question') || '';
    chatForm.requestSubmit();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && chatPanel && !chatPanel.hidden) {
    setChatOpen(false);
    chatLauncher?.focus();
  }
});
