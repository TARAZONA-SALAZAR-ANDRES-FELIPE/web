const adminForm = document.getElementById('adminForm');
const adminStatus = document.getElementById('adminStatus');

const fields = {
  businessName: document.getElementById('businessName'),
  businessDesc: document.getElementById('businessDesc'),
  businessHours: document.getElementById('businessHours'),
  businessLocation: document.getElementById('businessLocation'),
  businessServices: document.getElementById('businessServices'),
  businessPolicies: document.getElementById('businessPolicies'),
  businessWhatsapp: document.getElementById('businessWhatsapp'),
};

const preview = {
  name: document.getElementById('previewBusinessName'),
  desc: document.getElementById('previewBusinessDesc'),
  hours: document.getElementById('previewHours'),
  location: document.getElementById('previewLocation'),
  services: document.getElementById('previewServices'),
};

const state = loadState();

function hydrateForm() {
  fields.businessName.value = state.businessName;
  fields.businessDesc.value = state.businessDesc;
  fields.businessHours.value = state.businessHours;
  fields.businessLocation.value = state.businessLocation;
  fields.businessServices.value = state.businessServices;
  fields.businessPolicies.value = state.businessPolicies;
  fields.businessWhatsapp.value = state.businessWhatsapp;
}

function updateStatus(message) {
  if (adminStatus) {
    adminStatus.textContent = message;
  }
}

adminForm.addEventListener('submit', (event) => {
  event.preventDefault();

  state.businessName = fields.businessName.value || defaultData.businessName;
  state.businessDesc = fields.businessDesc.value || defaultData.businessDesc;
  state.businessHours = fields.businessHours.value || defaultData.businessHours;
  state.businessLocation = fields.businessLocation.value || defaultData.businessLocation;
  state.businessServices = fields.businessServices.value || defaultData.businessServices;
  state.businessPolicies = fields.businessPolicies.value || defaultData.businessPolicies;
  state.businessWhatsapp = fields.businessWhatsapp.value || defaultData.businessWhatsapp;

  saveState(state);
  updatePreview(state, preview);
  updateStatus('Los cambios se guardaron correctamente. Actualiza el demo para verlos en la vista del cliente.');
});

hydrateForm();
updatePreview(state, preview);
