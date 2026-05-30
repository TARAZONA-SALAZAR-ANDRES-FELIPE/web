const chatForm = document.getElementById('chatForm');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

const preview = {
  name: document.getElementById('previewBusinessName'),
  desc: document.getElementById('previewBusinessDesc'),
  hours: document.getElementById('previewHours'),
  location: document.getElementById('previewLocation'),
  services: document.getElementById('previewServices'),
};

const state = loadState();

function handleChatSubmit(event) {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  appendMessage(chatMessages, text, 'user');
  chatInput.value = '';
  const response = getBotResponse(text, state);
  setTimeout(() => appendMessage(chatMessages, response, 'bot'), 300);
}

chatForm.addEventListener('submit', handleChatSubmit);

updatePreview(state, preview);
appendMessage(chatMessages, 'Bienvenido a ChatPyme. Prueba preguntar por horarios, domicilio, ubicación o WhatsApp.', 'bot');
