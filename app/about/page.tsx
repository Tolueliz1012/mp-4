export default function About() {
  return (
    <main style={{ padding: "20px", color: "white" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "16px" }}>About This App</h1>

      <p style={{ marginBottom: "12px" }}>
        This is a weather application built using Next.js and the OpenWeather
        API.
      </p>

      <p style={{ marginBottom: "12px" }}>
        It fetches real-time weather data using a secure API key stored on the
        server, so your key is never exposed to the browser.
      </p>

      <p>
        Enter any city on the home page to get the current temperature,
        humidity, and weather conditions.
      </p>

      <a
        href="/"
        style={{ display: "inline-block", marginTop: "24px", color: "#2563eb" }}
      >
        ← Back to Home
      </a>
    </main>
  );
}
