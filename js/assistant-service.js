/* Motor de respuestas simuladas. Sustituye esta función por una llamada a tu backend cuando exista una API. */
const assistantConfig = {
  name: "Denty",
  business: "DoctorQDent",
  responseDelay: () => 800 + Math.floor(Math.random() * 701)
};

const knowledgeBase = [
  { keys: ["servicio", "tratamiento", "hacen", "ofrecen", "especialidad"], answer: "¡Tenemos varias opciones para cuidar tu sonrisa! 🦷\n\n• Evaluación dental: desde S/ 35\n• Limpieza dental: desde S/ 90\n• Blanqueamiento: desde S/ 350\n• Ortodoncia: evaluación desde S/ 50\n• Curaciones: desde S/ 100\n• Diseño de sonrisa: previa evaluación\n\nSon precios referenciales de esta demostración. ¿Cuál te interesa?" },
  { keys: ["precio", "precios", "costo", "cuanto", "cuánto", "tarifa"], answer: "¡Claro! 😊 Estos son algunos precios referenciales:\n\n• Evaluación dental: S/ 35\n• Limpieza dental: S/ 90\n• Blanqueamiento: S/ 350\n• Curaciones: S/ 100\n\nEl costo definitivo se determina luego de la evaluación profesional. ¿Quieres revisar nuestros planes?" },
  { keys: ["plan", "planes", "paquete", "promocion", "promoción", "universitario"], answer: "¡Tenemos 3 planes de ejemplo! ✨\n\n• Sonrisa Preventiva: S/ 149\n• Sonrisa Plus: S/ 249\n• Sonrisa Joven: S/ 119\n\nIncluyen combinaciones referenciales de evaluación y cuidado preventivo. Los precios son ficticios para este prototipo. Puedes ver el detalle en la sección «Planes»." },
  { keys: ["agenda", "agendar", "cita", "reservar", "reserva", "turno"], answer: "¡Vamos a coordinarlo! 📅 En la sección «Agenda tu cita» puedes elegir un servicio, especialista, fecha y horario de referencia. Al enviar el formulario verás un resumen de demostración. ¡Ojo! No se genera una reserva real en esta versión." },
  { keys: ["horario", "horarios", "atienden", "abren", "abierto"], answer: "Nuestro horario referencial es:\n\n🕘 Lunes a viernes: 9:00 a. m. – 7:00 p. m.\n🕘 Sábados: 9:00 a. m. – 2:00 p. m.\n\nEstos horarios son ficticios para el prototipo. ¿Te ayudo a preparar una solicitud de cita?" },
  { keys: ["dentista", "doctor", "doctora", "especialista", "equipo"], answer: "En el formulario de agenda puedes seleccionar entre la Dra. Valeria Torres, el Dr. Mateo Rivas y la Dra. Camila Paredes. Son perfiles de demostración y la disponibilidad real tendría que confirmarse con recepción." },
  { keys: ["ubicacion", "ubicación", "direccion", "dirección", "donde", "dónde", "lima"], answer: "DoctorQDent se presenta como un consultorio ubicado en Lima, Perú. Para esta demostración usamos la dirección ficticia Av. Ejemplo 123, Lima. ¡Recuerda confirmar la dirección real antes de visitarnos!" },
  { keys: ["experiencia", "años", "anios", "confianza"], answer: "¡Llevamos más de 20 años de experiencia en el cuidado dental! 💙 Nuestro enfoque es ofrecer atención personalizada, explicaciones claras y alternativas según las necesidades de cada paciente." },
  { keys: ["gracias", "genial", "perfecto", "ok"], answer: "¡Con mucho gusto! 💙 Estoy aquí para ayudarte. ¿Hay algo más que quieras conocer sobre DoctorQDent?" },
  { keys: ["hola", "buenos", "buenas", "hey"], answer: "¡Holaaa! 😄 Qué gusto tenerte por aquí. Puedo contarte sobre servicios, planes, precios, horarios o ayudarte a preparar una solicitud de cita. ¿Qué necesitas?" }
];

function createMockResponse(message, history = []) {
  const normalized = String(message || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const match = knowledgeBase.find(item => item.keys.some(key => normalized.includes(key.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))));
  if (match) return match.answer;
  if (normalized.includes("dolor") || normalized.includes("urgencia") || normalized.includes("sangra") || normalized.includes("hinch")) {
    return "Siento que estés pasando por eso. 💙 No puedo evaluar síntomas ni indicar un tratamiento por chat. Si tienes dolor intenso, hinchazón importante, fiebre o sangrado persistente, busca atención odontológica profesional cuanto antes. Si es una emergencia médica, acude a un servicio de urgencias.";
  }
  return "¡Buena pregunta! 😊 Por ahora puedo orientarte sobre nuestros servicios, planes, precios referenciales, horarios y solicitudes de cita. También puedes escribir «agendar» para que te guíe. Si necesitas una respuesta específica, el equipo del consultorio podrá ayudarte.";
}

/* Contrato preparado para futura integración: message + historial role/content. */
async function getAssistantResponse(message, history = []) {
  try {
    await new Promise(resolve => setTimeout(resolve, assistantConfig.responseDelay()));
    return createMockResponse(message, history);
    // Futuro: return await fetch('/api/assistant', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({message, history}) }).then(r => { if(!r.ok) throw new Error('API error'); return r.json(); }).then(data => data.reply);
  } catch (error) {
    console.error("Error al generar respuesta del asistente:", error);
    throw new Error("No pude procesar tu consulta. Inténtalo nuevamente.");
  }
}
