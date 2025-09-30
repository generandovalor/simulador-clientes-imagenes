// This function acts as a secure proxy between the frontend and the Google Apps Script.
// It hides the original script URL and prevents potential CORS issues.

const fetch = require('node-fetch');

exports.handler = async (event, context) => {
  // Get the Google Apps Script URL from an environment variable for security.
  const GOOGLE_APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;

  if (!GOOGLE_APPS_SCRIPT_URL) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "La URL del script de Google no está configurada en el servidor." }),
    };
  }

  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL);
    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: `Error fetching data from Google: ${response.statusText}` }),
      };
    }
    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*", // Allow requests from any origin
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
  } catch (error) {
    console.error("Error in Netlify function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: `Ocurrió un error interno: ${error.message}` }),
    };
  }
};


