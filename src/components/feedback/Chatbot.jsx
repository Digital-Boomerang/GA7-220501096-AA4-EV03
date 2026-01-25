/**
 * Chatbot institucional CDA Certimotos Prado
 * Conversión del script original JavaScript a React
 * Mantiene lógica de FAQ, estados y respuestas dinámicas
 */

import { useEffect, useRef, useState } from "react";

function Chatbot() {

  /* ===============================
     REFERENCIAS UI
     =============================== */
  const chatBoxRef = useRef(null);
  const chatContentRef = useRef(null);
  const userInputRef = useRef(null);

  /* ===============================
     CONFIGURACIÓN GENERAL
     =============================== */
  const CONFIG = {
    MAX_LENGTH: 200,
    MAX_INTENTOS_FALLIDOS: 2,
    BOT_DELAY: 800
  };

  /* ===============================
     ESTADOS DEL BOT
     =============================== */
  const BOT_STATE = {
    INICIO: "INICIO",
    ESPERANDO: "ESPERANDO",
    OPERADOR: "OPERADOR"
  };

  const [estadoActual, setEstadoActual] = useState(BOT_STATE.INICIO);
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [mensajes, setMensajes] = useState([]);

  /* ===============================
     BASE DE CONOCIMIENTO FAQ
     =============================== */
  const FAQ = {
    saludo: "Hola, soy el asistente virtual de Certimotos Prado. ¿En qué puedo ayudarte?",
    horarios: "Atendemos lunes a viernes de 6:00 a.m. a 5:30 p.m., sábados de 6:00 a.m. a 3:30 p.m. y domingos de 7:00 a.m. a 1:30 p.m.",
    documentos: "Debes presentar: cédula y licencia de conducción.",
    cita: "Puedes agendar tu cita desde el botón Agendar Cita en la página principal.",
    contacto: "Teléfono: (604) 408 2875 | WhatsApp: +57 317 688 1718 | Dirección: Cra 48 #65-41 Medellín",
    operador: "Te comunicaré con un asesor humano. Por favor espera un momento.",
    desconocido: "No logré entender tu solicitud."
  };

  /* ===============================
     UTILIDADES
     =============================== */
  function normalizar(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function agregarMensaje(texto, emisor = "bot") {
    setMensajes(prev => [...prev, { texto, emisor }]);
  }

  function limpiarInput() {
    userInputRef.current.value = "";
  }

  /* ===============================
     OPCIONES RÁPIDAS
     =============================== */
  function mostrarOpciones() {
    agregarMensaje(
      `<div class="chat-opciones">
        <button data-action="cita">Agendar cita</button>
        <button data-action="horarios">Horarios</button>
        <button data-action="documentos">Documentos</button>
        <button data-action="contacto">Contacto</button>
      </div>`
    );
  }

  /* ===============================
     EVENTOS PRINCIPALES
     =============================== */
  function abrirChat() {
    chatBoxRef.current.style.display = "block";
    userInputRef.current.focus();

    if (estadoActual === BOT_STATE.INICIO) {
      agregarMensaje(FAQ.saludo);
      mostrarOpciones();
      setEstadoActual(BOT_STATE.ESPERANDO);
    }
  }

  function cerrarChat() {
    chatBoxRef.current.style.display = "none";
  }

  function enviarMensaje(e) {
    if (e.key !== "Enter") return;

    let mensaje = userInputRef.current.value.trim();
    if (!mensaje) return;

    agregarMensaje(mensaje, "user");
    limpiarInput();

    setTimeout(() => procesarMensaje(mensaje), CONFIG.BOT_DELAY);
  }

  function procesarMensaje(mensaje) {
    if (estadoActual === BOT_STATE.OPERADOR) return;

    const texto = normalizar(mensaje);

    if (texto.includes("hola") || texto.includes("buenas")) {
      setIntentosFallidos(0);
      agregarMensaje(FAQ.saludo);
      mostrarOpciones();
      return;
    }

    if (texto.includes("cita")) return responderAccion("cita");
    if (texto.includes("horario")) return responderAccion("horarios");
    if (texto.includes("documento")) return responderAccion("documentos");
    if (texto.includes("contacto")) return responderAccion("contacto");

    manejarNoEntendido();
  }

  function responderAccion(accion) {
    setIntentosFallidos(0);
    agregarMensaje(FAQ[accion] || FAQ.desconocido);
    mostrarOpciones();
  }

  function manejarNoEntendido() {
    setIntentosFallidos(prev => {
      const nuevo = prev + 1;
      if (nuevo > CONFIG.MAX_INTENTOS_FALLIDOS) {
        setEstadoActual(BOT_STATE.OPERADOR);
        agregarMensaje(FAQ.operador);
        return nuevo;
      }
      agregarMensaje(FAQ.desconocido);
      mostrarOpciones();
      return nuevo;
    });
  }

  /* ===============================
     AUTO SCROLL
     =============================== */
  useEffect(() => {
    if (chatContentRef.current) {
      chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
    }
  }, [mensajes]);

  /* ===============================
     RENDER UI
     =============================== */
  return (
    <div id="chatbot-widget" className="chatbot-w">

      {/* Botón flotante */}
      <button className="btn btn-warning rounded-circle shadow chatbot-btn" onClick={abrirChat}>
        <img src="/assets/chatbot-icon.svg" alt="Chatbot" className="chatbot-img" />
      </button>

      {/* Caja del chat */}
      <div id="chatBox" ref={chatBoxRef} className="bg-white shadow rounded p-3 mt-2 chatbox-s" style={{ display: "none" }}>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <strong>Asistente Virtual</strong>
          <button className="btn btn-sm btn-light" onClick={cerrarChat}>✕</button>
        </div>

        <div ref={chatContentRef} className="chatContent-s mb-2 small border p-2 rounded bg-light" style={{ height: "250px", overflowY: "auto" }}>
          {mensajes.map((msg, index) => (
            <p key={index}>
              <strong>{msg.emisor === "user" ? "Tú" : "Bot"}:</strong>{" "}
              <span dangerouslySetInnerHTML={{ __html: msg.texto }} />
            </p>
          ))}
        </div>

        <input
          ref={userInputRef}
          type="text"
          className="form-control form-control-sm"
          placeholder="Escribe tu mensaje..."
          onKeyDown={enviarMensaje}
        />
      </div>
    </div>
  );
}

export default Chatbot;
