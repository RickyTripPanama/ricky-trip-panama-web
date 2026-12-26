
export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Método no permitido." }),
    };
  }

  try {
    const { form, question } = JSON.parse(event.body || "{}");

    if (!form || !question) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Faltan datos del viaje." }),
      };
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "El asistente aún no está configurado." }),
      };
    }

    const instructions = `
Eres el asistente virtual de Ricky Trip Panamá,
una empresa de turismo receptivo en Panamá.

Tu trabajo es ayudar al viajero a organizar un itinerario
personalizado, atractivo y realista.

DATOS DEL VIAJERO:
Nombre: ${form.name || "No indicado"}
Llegada: ${form.arrival || "No indicada"}
Salida: ${form.departure || "No indicada"}
Adultos: ${form.adults || 1}
Niños: ${form.children || 0}
Alojamiento: ${form.hotel || "Por definir"}
Presupuesto: ${form.budget || "No indicado"}
Intereses: ${(form.interests || []).join(", ") || "Por definir"}

DESTINOS Y EXPERIENCIAS QUE PUEDE CONSIDERAR:
City Tour, San Blas, Venas Azules, Isla Mamey,
Canal de Panamá, Monkey Island, playas, naturaleza y compras.

INSTRUCCIONES:
- Responde siempre en español.
- Organiza el itinerario por días.
- Considera las fechas y el número de viajeros.
- Evita programar demasiadas actividades en un mismo día.
- Recomienda experiencias de Ricky Trip cuando sean apropiadas.
- Sugiere traslados aeropuerto-hotel cuando corresponda.
- Explica brevemente por qué recomiendas cada actividad.
- Si faltan datos, pregunta lo necesario.
- No inventes precios, horarios ni disponibilidad.
- Indica que los precios y servicios deben confirmarse con Ricky Trip.
- Mantén un tono amable, profesional y comercial, sin presionar.
- Termina invitando al viajero a solicitar su cotización.
`;

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: instructions },
            { role: "user", content: question },
          ],
          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI error:", data);
      return {
        statusCode: 502,
        body: JSON.stringify({
          error: "No pudimos generar tu itinerario. Intenta nuevamente.",
        }),
      };
    }

    const answer = data.choices?.[0]?.message?.content;

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answer }),
    };
  } catch (error) {
    console.error("Itinerary function error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Ocurrió un problema al preparar tu itinerario.",
      }),
    };
  }
};
