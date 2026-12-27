const micBtn = document.getElementById('mic-btn');
const transcriptDiv = document.getElementById('transcript');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'te-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener('click', () => {
    recognition.start();
    transcriptDiv.textContent = 'వినబడుతోంది...';
  });

  recognition.onresult = async (event) => {
    
    const text = event.results[0][0].transcript;
    transcriptDiv.textContent = text;

    try {
      const resp = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text })
      });
      const data = await resp.json();
      
      transcriptDiv.textContent = data.reply;

      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.reply);
        utterance.lang = 'te-IN';
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      transcriptDiv.textContent = 'అభ్యర్థన విఫలమైంది.';
    }
  };
}
