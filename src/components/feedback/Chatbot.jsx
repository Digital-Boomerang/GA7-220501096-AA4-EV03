/**
 * Chatbot institucional CDA Certimotos Prado
 * Versión funcional y compatible con React
 */

import { useEffect, useRef, useState } from "react";

function Chatbot() {

  const chatBoxRef = useRef(null);
  const chatContentRef = useRef(null);
  const userInputRef = useRef(null);

  const BOT_STATE = {
    INICIO: "INICIO",
    ESPERANDO: "ESPERANDO",
    OPERADOR: "OPERADOR"
  };

  const [estadoActual, setEstadoActual] = useState(BOT_STATE.INICIO);
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [mensajes, setMensajes] = useState([]);

  const FAQ = {
    saludo: "Hola 👋 Soy el asistente virtual de <strong>CDA Certimotos Prado</strong>. ¿Cómo puedo ayudarte?",
    horarios: "⏰ Horarios:<br/>L–V 6:00 a.m. – 5:30 p.m.<br/>Sáb 6:00 a.m. – 3:30 p.m.<br/>Dom 7:00 a.m. – 1:30 p.m.",
    documentos: "📄 Documentos:<br/>• Cédula<br/>• Licencia<br/>• Tarjeta de propiedad",
    cita: "Puedes agendar tu cita desde la opción <strong>Agendar Cita</strong> en el sitio web.",
    contacto: "📍 Cra 48 #65-41 Prado Centro<br/>📞 (604) 408 2875<br/>📲 317 688 1718",
    operador: "Te comunicaremos con un asesor humano vía WhatsApp 📲",
    desconocido: "No entendí tu mensaje. Usa las opciones 👇"
  };

  const agregarMensaje = (texto, emisor = "bot", opciones = false) => {
    setMensajes(prev => [...prev, { texto, emisor, opciones }]);
  };

  const mostrarOpciones = () => {
    agregarMensaje("", "bot", true);
  };

  const abrirChat = () => {
    chatBoxRef.current.style.display = "block";
    userInputRef.current.focus();

    if (estadoActual === BOT_STATE.INICIO) {
      agregarMensaje(FAQ.saludo);
      mostrarOpciones();
      setEstadoActual(BOT_STATE.ESPERANDO);
    }
  };

  const cerrarChat = () => {
    chatBoxRef.current.style.display = "none";
  };

  const responderAccion = (accion) => {
    setIntentosFallidos(0);
    agregarMensaje(FAQ[accion] || FAQ.desconocido);
    mostrarOpciones();
  };

  const enviarMensaje = (e) => {
    if (e.key !== "Enter") return;
    const mensaje = userInputRef.current.value.trim();
    if (!mensaje) return;

    agregarMensaje(mensaje, "user");
    userInputRef.current.value = "";

    procesarMensaje(mensaje);
  };

  const procesarMensaje = (mensaje) => {
    if (/cita|agendar/.test(mensaje)) return responderAccion("cita");
    if (/horario|hora/.test(mensaje)) return responderAccion("horarios");
    if (/documento/.test(mensaje)) return responderAccion("documentos");
    if (/contacto|direccion|telefono/.test(mensaje)) return responderAccion("contacto");

    manejarNoEntendido();
  };

  const manejarNoEntendido = () => {
    setIntentosFallidos(prev => {
      const nuevo = prev + 1;
      if (nuevo > 2) {
        agregarMensaje(FAQ.operador);
        return nuevo;
      }
      agregarMensaje(FAQ.desconocido);
      mostrarOpciones();
      return nuevo;
    });
  };

  useEffect(() => {
    chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
  }, [mensajes]);

  return (
    <div className="position-fixed end-0 me-3" style={{ bottom: "90px", zIndex: 1050 }}>

      <button
        className="btn btn-warning rounded-circle shadow"
        style={{ width: "60px", height: "60px" }}
        onClick={abrirChat}
      >
        <i className="bi bi-chat-dots-fill fs-4"></i>
      </button>

      <div ref={chatBoxRef} className="card shadow mt-2" style={{ width: "320px", display: "none" }}>

        <div className="card-header bg-dark text-warning d-flex justify-content-between">
          <strong>Asistente CDA</strong>
          <button className="btn btn-sm btn-light" onClick={cerrarChat}>✕</button>
        </div>

        <div ref={chatContentRef} className="card-body small" style={{ height: "260px", overflowY: "auto" }}>
          {mensajes.map((msg, i) => (
            <div key={i} className={`mb-2 ${msg.emisor === "user" ? "text-end" : ""}`}>
              {msg.opciones ? (
                <div className="d-flex flex-wrap gap-2">
                  <button onClick={() => responderAccion("cita")} className="btn btn-sm btn-outline-warning">Agendar cita</button>
                  <button onClick={() => responderAccion("horarios")} className="btn btn-sm btn-outline-warning">Horarios</button>
                  <button onClick={() => responderAccion("documentos")} className="btn btn-sm btn-outline-warning">Documentos</button>
                  <button onClick={() => responderAccion("contacto")} className="btn btn-sm btn-outline-warning">Contacto</button>
                </div>
              ) : (
                <span
                  className={`d-inline-block p-2 rounded ${
                    msg.emisor === "user" ? "bg-warning text-dark" : "bg-light border"
                  }`}
                  dangerouslySetInnerHTML={{ __html: msg.texto }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="card-footer">
          <input
            ref={userInputRef}
            className="form-control form-control-sm"
            placeholder="Escribe tu mensaje…"
            onKeyDown={enviarMensaje}
          />
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
