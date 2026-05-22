const supabaseUrl = window.ENV.SUPABASE_URL;
const supabaseKey = window.ENV.SUPABASE_KEY;
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

document.getElementById('registroForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = {
    nombre: document.getElementById('nombre').value,
    email: document.getElementById('email').value,
    telefono: document.getElementById('telefono').value,
    tipo: document.getElementById('tipo').value,
    mensaje: document.getElementById('mensaje').value,
    fecha: new Date().toISOString()
  };

  const { error } = await supabaseClient.from('resgistros').insert([datos]);
  if (error) alert('Error: ' + error.message);
  else {
    alert('¡Mensaje enviado correctamente!');
    e.target.reset();
  }
});

function toggleChat() {
  document.getElementById('chat-window').classList.toggle('hidden');
}

function addMessage(text, isUser = false) {
  const content = document.getElementById('chat-content');
  const div = document.createElement('div');
  
  if (isUser) {
    div.className = 'flex justify-end';
    div.innerHTML = `<div class="bg-[#003087] text-white p-4 rounded-3xl rounded-tr-none max-w-[75%]">${text}</div>`;
  } else {
    div.className = 'flex gap-3';
    div.innerHTML = `
      <div class="w-8 h-8 bg-[#003087] text-white rounded-2xl flex items-center justify-center text-lg flex-shrink-0">🤖</div>
      <div class="bg-white p-4 rounded-3xl rounded-tl-none max-w-[80%] shadow-sm">${text}</div>`;
  }
  content.appendChild(div);
  content.scrollTop = content.scrollHeight;
}

function quickReply(type) {
  let text = "";
  let response = "";

  if (type === 'dieta') {
    text = "Háblame sobre dieta deportiva";
    response = "Una buena dieta deportiva debe incluir carbohidratos complejos, proteínas de alta calidad y grasas saludables. Se recomienda ajustar las cantidades según el deporte y el objetivo (ganancia muscular, pérdida de grasa o rendimiento).";
  }
  else if (type === 'suplementos') {
    text = "Qué suplementos me recomiendas";
    response = "Los más recomendados son: Proteína Whey, Creatina Monohidratada, BCAA, Beta-Alanina y electrolitos. Siempre deben ser personalizados según tu alimentación y tipo de entrenamiento.";
  }
  else if (type === 'hidratacion') {
    text = "Consejos de hidratación";
    response = "Bebe entre 500 y 750 ml de líquido por hora de ejercicio. En sesiones largas o con mucho sudor, incluye bebidas con electrolitos para evitar calambres y fatiga.";
  }
  else if (type === 'maraton') {
    text = "Nutrición para maratón";
    response = "Para maratones es clave hacer carbo-loading 2-3 días antes, consumir 30-60g de carbohidratos por hora durante la carrera y tener una estrategia de hidratación bien entrenada.";
  }

  addMessage(text, true);
  setTimeout(() => addMessage(response), 600);
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  if (!input.value.trim()) return;
  
  addMessage(input.value, true);
  const question = input.value;
  input.value = "";
  
  setTimeout(() => botResponse(question), 700);
}

function botResponse(question) {
  const q = question.toLowerCase().trim();
  let response = "Gracias por tu pregunta. ¿Puedes darme más detalles para ayudarte mejor?";

  if (q.includes("hola") || q.includes("buenos")) 
    response = "¡Hola! Soy NutriBot 🤖 especialista en nutrición deportiva. ¿Qué duda tienes?";

  else if (q.includes("dieta") || q.includes("alimentacion") || q.includes("comer") || q.includes("desayuno")) 
    response = "Una dieta deportiva debe ser equilibrada y adaptada a tu disciplina. Prioriza carbohidratos alrededor del entrenamiento y proteínas para la recuperación muscular.";

  else if (q.includes("suplemento") || q.includes("proteina") || q.includes("creatina") || q.includes("whey")) 
    response = "Los suplementos más útiles son Proteína Whey post-entreno, Creatina para fuerza y potencia, y electrolitos durante entrenamientos largos.";

  else if (q.includes("hidratacion") || q.includes("agua") || q.includes("beber")) 
    response = "Mantén una buena hidratación. 500-750 ml por hora de ejercicio. En pruebas largas usa bebidas isotónicas con sodio y potasio.";

  else if (q.includes("maraton") || q.includes("ultra") || q.includes("triatlón") || q.includes("larga distancia")) 
    response = "En distancias largas el carbo-loading previo es fundamental, además de consumir carbohidratos cada 45 minutos durante la competencia.";

  else if (q.includes("gracias")) 
    response = "¡De nada! Si tienes más preguntas sobre nutrición deportiva, aquí estoy.";

  addMessage(response);
}

document.getElementById('chat-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

window.onload = () => {
  setTimeout(() => {
    const content = document.getElementById('chat-content');
    if (content.children.length === 0) {
      addMessage("¡Hola! Soy NutriBot 🤖<br>Tu asistente de nutrición deportiva.<br>¿En qué te puedo ayudar hoy?");
    }
  }, 600);
};

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));