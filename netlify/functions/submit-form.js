export async function handler(event) {
  try {
    const data = JSON.parse(event.body);

    if (!process.env.FORMSPREE_URL) {
      console.error("FORMSPREE_URL is not set");
      return { statusCode: 500, body: "Missing FORMSPREE_URL" };
    }

    const response = await fetch(process.env.FORMSPREE_URL, {
      method: "POST",
      headers: {
        "Accept": "application/json", 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify(data),
    });

    const text = await response.text(); // grab raw response for debugging
    console.log("Formspree response:", text);

    if (!response.ok) {
      return { statusCode: response.status, body: text };
    }

    return { statusCode: 200, body: JSON.stringify({ message: "Success" }) };
  } catch (error) {
    console.error("Function error:", error);
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
}
