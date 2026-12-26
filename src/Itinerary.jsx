
import { useState } from "react";
import "./itinerary.css";

const WHATSAPP = "50765629520";

const interests = [
  "City Tour",
  "San Blas",
  "Venas Azules",
  "Isla Mamey",
  "Canal de Panamá",
  "Monkey Island",
  "Playas",
  "Naturaleza",
  "Compras",
];

export default function Itinerary() {
  const [form, setForm] = useState({
    name: "",
    arrival: "",
    departure: "",
    adults: 2,
    children: 0,
    hotel: "",
    budget: "",
    interests: [],
  });

  const [days, setDays] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const toggleInterest = (interest) => {
    setForm((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }));
  };

  const createItinerary = async () => {
    if (!form.arrival || !form.departure) {
      alert("Selecciona las fechas de llegada y salida.");
      return;
    }

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("/.netlify/functions/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form, question: "Crea un itinerario de viaje día por día." }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo crear el itinerario.");
      }

      setAnswer(data.answer);
    } catch (error) {
      setAnswer(
        "No pudimos conectar con el asistente en este momento. Intenta nuevamente o solicita ayuda por WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const askAssistant = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/.netlify/functions/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form, question }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo obtener una respuesta.");
      }

      setAnswer(data.answer);
      setQuestion("");
    } catch (error) {
      setAnswer("No pudimos conectar con el asistente. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = () => {
    const message = [
      "¡Hola Ricky Trip Panamá! Quiero cotizar mi itinerario.",
      "",
      `Nombre: ${form.name || "No indicado"}`,
      `Llegada: ${form.arrival}`,
      `Salida: ${form.departure}`,
      `Adultos: ${form.adults}`,
      `Niños: ${form.children}`,
      `Hotel: ${form.hotel || "Por definir"}`,
      `Presupuesto: ${form.budget || "Por definir"}`,
      `Intereses: ${form.interests.join(", ") || "Por definir"}`,
      "",
      "Mi itinerario propuesto:",
      answer || "Deseo ayuda para organizarlo.",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="itinerary-section" id="crea-tu-itinerario">
      <div className="itinerary-heading">
        <span>PLANIFICA TU EXPERIENCIA</span>
        <h2>Crea tu itinerario en Panamá</h2>
        <p>
          Cuéntanos cómo será tu viaje y deja que nuestro asistente IA
          te ayude a organizar cada día. Nosotros te ayudamos a hacerlo realidad.
        </p>
      </div>

      <div className="itinerary-container">
        <div className="itinerary-card">
          <h3>1. Cuéntanos sobre tu viaje</h3>

          <label>Tu nombre</label>
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="¿Cómo te llamas?"
          />

          <div className="itinerary-grid">
            <div>
              <label>Fecha de llegada</label>
              <input
                type="date"
                value={form.arrival}
                onChange={(e) => update("arrival", e.target.value)}
              />
            </div>
            <div>
              <label>Fecha de salida</label>
              <input
                type="date"
                value={form.departure}
                min={form.arrival || undefined}
                onChange={(e) => update("departure", e.target.value)}
              />
            </div>
          </div>

          <div className="itinerary-grid">
            <div>
              <label>Adultos</label>
              <input
                type="number"
                min="1"
                value={form.adults}
                onChange={(e) => update("adults", Math.max(1, Number(e.target.value)))}
              />
            </div>
            <div>
              <label>Niños</label>
              <input
                type="number"
                min="0"
                value={form.children}
                onChange={(e) => update("children", Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <label>Hotel o lugar de alojamiento</label>
          <input
            value={form.hotel}
            onChange={(e) => update("hotel", e.target.value)}
            placeholder="Hotel, zona o todavía por definir"
          />

          <label>Presupuesto aproximado por persona</label>
          <select
            value={form.budget}
            onChange={(e) => update("budget", e.target.value)}
          >
            <option value="">Seleccionar presupuesto</option>
            <option value="Menos de $100">Menos de $100</option>
            <option value="$100 a $250">$100 a $250</option>
            <option value="$250 a $500">$250 a $500</option>
            <option value="Más de $500">Más de $500</option>
            <option value="Flexible">Flexible</option>
          </select>

          <label>¿Qué te gustaría conocer?</label>
          <div className="itinerary-interests">
            {interests.map((interest) => (
              <button
                type="button"
                key={interest}
                className={
                  form.interests.includes(interest) ? "selected" : ""
                }
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </button>
            ))}
          </div>

          <button
            className="itinerary-primary"
            onClick={createItinerary}
            disabled={loading}
          >
            {loading ? "Preparando tu viaje..." : "Crear mi itinerario con IA"}
          </button>
        </div>

        <div className="itinerary-card itinerary-assistant">
          <span className="itinerary-ai-label">ASISTENTE DE VIAJES IA</span>
          <h3>2. Diseñemos tu aventura</h3>
          <p>
            Nuestro asistente te ayudará a distribuir las actividades
            por día y recomendar experiencias según tu viaje.
          </p>

          <div className="itinerary-answer">
            {answer ||
              "¡Hola! Primero completa tus datos y crea tu itinerario. Después podremos ajustar tu plan juntos."}
          </div>

          <label>¿Qué deseas cambiar o consultar?</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ejemplo: Quiero visitar San Blas el segundo día..."
            rows="3"
          />

          <button
            className="itinerary-secondary"
            onClick={askAssistant}
            disabled={loading || !question.trim()}
          >
            {loading ? "Consultando..." : "Consultar al asistente"}
          </button>

          <button
            className="itinerary-whatsapp"
            onClick={whatsappMessage}
          >
            Enviar mi itinerario por WhatsApp
          </button>

          <small>
            Los tours, precios y disponibilidad se confirman directamente
            con Ricky Trip Panamá.
          </small>
        </div>
      </div>
    </section>
  );
}
