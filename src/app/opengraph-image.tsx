import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Gopal Gohil — Full-Stack Web & Mobile Developer (Gopal.dev)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(168,85,247,0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(236,72,153,0.22), transparent 45%), #08080a",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: "#ffffff" }}>Gopal.dev</span>
            <span style={{ fontSize: 20, fontWeight: 600, color: "#ec4899" }}>portfolio</span>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              border: "1.5px solid #a855f7",
              fontSize: 20,
              color: "#f5f5f7",
            }}
          >
            Open to Full-Time Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>
            Gopal Gohil
          </div>
          <div style={{ fontSize: 32, color: "#d4d4d8", fontWeight: 500 }}>
            Full-Stack Web &amp; Mobile Developer • Vadodara, India
          </div>
          <div style={{ fontSize: 22, color: "#a1a1aa" }}>
            MCA @ Sigma University • Ex-Full-Stack Intern @ Digiflux Technologies
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            "React.js",
            "Next.js",
            "React Native",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Redis",
            "Docker",
          ].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                fontSize: 20,
                color: "#f4f4f5",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
