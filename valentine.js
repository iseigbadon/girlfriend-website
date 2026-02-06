// Valentine Question Page - Simple interaction

// Button elements
const acceptBtn = document.getElementById('acceptBtn');
const declineBtn = document.getElementById('declineBtn');
const questionPhase = document.getElementById('questionPhase');
const answersPhase = document.getElementById('answersPhase');
const answerText = document.getElementById('answerText');

// Hide answer phase initially
answersPhase.style.display = 'none';
answerText.style.opacity = '0';

const responses = [
  "I knew you couldn't resist... 😏",
  "You're absolutely right. You're too good to pass up. 💋",
  "Smart choice. You won't regret this. 😉",
  "Finally admitting it, huh? 💋✨"
];

// Accept button interaction - show answer phase
acceptBtn.addEventListener('click', () => {
  // Hide question buttons
  questionPhase.classList.remove('active');
  questionPhase.style.opacity = '0';
  questionPhase.style.transform = 'scale(0.9)';
  questionPhase.style.pointerEvents = 'none';
  
  // Show answer phase
  setTimeout(() => {
    answersPhase.classList.add('active');
    answersPhase.style.display = 'block';
    answersPhase.style.opacity = '0';
    answersPhase.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
      answersPhase.style.opacity = '1';
      answersPhase.style.transform = 'scale(1)';
    }, 50);

    // Populate answer text after display transition starts
    setTimeout(() => {
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      answerText.textContent = randomResponse;
    }, 400);
  }, 200);
});

// Decline button (runs away with charm)
declineBtn.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  declineBtn.style.left = x + 'px';
  declineBtn.style.top = y + 'px';
  declineBtn.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
});

declineBtn.addEventListener('click', () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  declineBtn.style.left = x + 'px';
  declineBtn.style.top = y + 'px';
});

// Animation styles
const style = document.createElement('style');
style.textContent = `
  .btn {
    position: relative;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .btn.floating {
    animation: float-button 2.5s ease-in-out infinite;
  }

  .btn.floating:hover {
    transform: translateY(-8px) scale(1.08);
    box-shadow: 0 20px 40px rgba(255, 20, 147, 0.5);
  }

  @keyframes float-button {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }

  .btn-icon {
    display: inline-block;
    margin-left: 10px;
    animation: spin-icon 2s linear infinite;
  }

  @keyframes spin-icon {
    0% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.2) rotate(10deg); }
    100% { transform: scale(1) rotate(0deg); }
  }
`;
document.head.appendChild(style);
