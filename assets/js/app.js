const defaultData = {
  businessName: 'Restaurante La Esquina',
  businessDesc: 'Comidas típicas, domicilio local y atención personalizada.',
  businessHours: 'Lun a Sáb 8:00 - 21:00',
  businessLocation: 'Calle 8 # 5-12, Ocaña',
  businessServices: 'Desayunos, almuerzos, domicilios',
  businessPolicies: 'Atención amable, pago en efectivo y transferencia, cambios según disponibilidad.',
  businessWhatsapp: '+57 300 000 0000',
  selectedPlan: 'Profesional',
};

const storageKey = 'chatpymeBusinessData';

function loadState() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return { ...defaultData };
    return { ...defaultData, ...JSON.parse(saved) };
  } catch (error) {
    return { ...defaultData };
  }
}

function saveState(state) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function updatePreview(state, preview) {
  if (!preview) return;
  if (preview.name) preview.name.textContent = state.businessName;
  if (preview.desc) preview.desc.textContent = state.businessDesc;
  if (preview.hours) preview.hours.textContent = state.businessHours;
  if (preview.location) preview.location.textContent = state.businessLocation;
  if (preview.services) preview.services.textContent = state.businessServices;
}

function appendMessage(container, text, sender = 'bot') {
  if (!container) return;
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  container.appendChild(message);
  container.scrollTop = container.scrollHeight;
}

function getBotResponse(question, state) {
  const input = question.toLowerCase();
  const keywords = [
    { terms: ['horario', 'hora', 'atención'], response: `Nuestro horario es ${state.businessHours}.` },
    { terms: ['ubicación', 'dónde', 'ubicado', 'direccion', 'dirección'], response: `Estamos en ${state.businessLocation}.` },
    { terms: ['servicio', 'servicios', 'producto', 'productos', 'ofrecemos', 'ofrece'], response: `Ofrecemos ${state.businessServices}.` },
    { terms: ['domicilio', 'domicilios', 'reparto'], response: `Sí, realizamos domicilios locales. Pregunta tus opciones y precios actuales.` },
    { terms: ['precio', 'cost', 'costo', 'valor', 'tarifa'], response: `Nuestros precios son competitivos, pregunta por el producto o servicio específico para una respuesta personalizada.` },
    { terms: ['whatsapp', 'whataspp', 'mensaje', 'contacto'], response: `Puedes contactarnos por WhatsApp al ${state.businessWhatsapp}.` },
    { terms: ['política', 'politicas', 'políticas', 'cambio', 'devolución'], response: `Nuestras políticas: ${state.businessPolicies}` },
    { terms: ['plan', 'planes', 'suscripción', 'premium', 'básico', 'profesional'], response: `Actualmente contamos con planes Básico, Profesional y Premium. Elige el que mejor se adapte a tu PYME.` },
  ];

  for (const item of keywords) {
    if (item.terms.some((term) => input.includes(term))) {
      return item.response;
    }
  }

  if (input.includes('hola') || input.includes('buenas') || input.includes('buen dia') || input.includes('buenas tardes')) {
    return `Hola, soy ChatPyme. ¿En qué puedo ayudarte hoy?`;
  }

  if (input.includes('gracias') || input.includes('ok') || input.includes('muchas gracias')) {
    return `Con gusto. Si necesitas más detalles, pregunta por horarios, domicilios o WhatsApp.`;
  }

  return `Esta es una respuesta automática basada en la información del negocio: ${state.businessDesc}. Si quieres, pregunta por horarios, ubicación o servicios.`;
}
