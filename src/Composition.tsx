import { Img } from "remotion";

export const MyComposition = () => {
  const heroImageUrl =
    "https://storage.googleapis.com/msgsndr/jVaNJQ2PdtMauGUhPNrt/media/6936b14fe6551c12950bd6bf.png";
  const footerImageUrl =
    "https://storage.googleapis.com/msgsndr/jVaNJQ2PdtMauGUhPNrt/media/6936b14fe6551c4d4c0bd6be.png";

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f7fb",
        color: "#0f172a",
        fontFamily: "'Inter', 'Helvetica', Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: 720,
          maxWidth: "92%",
          background: "#ffffff",
          borderRadius: 20,
          boxShadow: "0 14px 40px rgba(15, 23, 42, 0.18)",
          overflow: "hidden",
        }}
      >
        <div style={{ background: "#0a2742", padding: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: "#e2e8f0",
              fontSize: 14,
              letterSpacing: 0.4,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#34d399",
                boxShadow: "0 0 0 5px rgba(52,211,153,0.16)",
              }}
            />
            Agent’s Elite Tech Emailer
          </div>
        </div>

        <div style={{ padding: "32px 36px 16px", background: "#0a2742" }}>
          <Img
            src={heroImageUrl}
            alt="Agent's Elite Tech hero"
            style={{
              width: "100%",
              borderRadius: 16,
              border: "1px solid rgba(226,232,240,0.28)",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.35)",
            }}
          />
        </div>

        <div style={{ padding: "32px 36px 24px" }}>
          <p
            style={{
              fontSize: 13,
              letterSpacing: 0.3,
              textTransform: "uppercase",
              fontWeight: 700,
              color: "#475569",
              margin: "0 0 8px",
            }}
          >
            Your Compliance Headache Ends Today
          </p>
          <h1
            style={{
              fontSize: 32,
              margin: "0 0 14px",
              color: "#0f172a",
              lineHeight: 1.15,
            }}
          >
            Hi there,
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 18px",
              color: "#1f2937",
            }}
          >
            If you’re tired of juggling call recordings, full voicemails, compliance
            rules, and managing multiple devices, you’re not alone. Agents everywhere
            are feeling the weight of CMS requirements and increasing client
            expectations.
          </p>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 18px",
              color: "#1f2937",
            }}
          >
            Agent’s Elite Tech was built to take that weight off your shoulders. With
            one simple platform, you get:
          </p>

          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: 14,
              padding: 18,
              marginBottom: 22,
            }}
          >
            <ul
              style={{
                paddingLeft: 20,
                margin: 0,
                display: "grid",
                gap: 10,
                fontSize: 16,
                color: "#0f172a",
              }}
            >
              <li>HIPAA secure call recording and lifetime storage</li>
              <li>Unlimited calling and texting</li>
              <li>No more full voicemails</li>
              <li>Seamless device switching between computer and phone</li>
              <li>A dedicated business line separate from your personal line</li>
            </ul>
          </div>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 16px",
              color: "#1f2937",
            }}
          >
            This isn’t another add-on or patchwork solution. This is your tech
            foundation, built specifically for Medicare and health agents who need
            compliance handled for them.
          </p>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 22px 28px 0",
              color: "#1f2937",
            }}
          >
            Click below to transform your workflow so you can focus on what actually
            drives revenue: serving clients.
          </p>

          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <a
              href="https://agentelitemed.com/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
                color: "#ffffff",
                padding: "14px 22px",
                borderRadius: 12,
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 16,
                boxShadow: "0 16px 35px rgba(37, 99, 235, 0.35)",
              }}
            >
              Transform Your Workflow
            </a>
            <span style={{ color: "#475569", fontSize: 14 }}>
              No more compliance headaches—ever.
            </span>
          </div>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "26px 0 6px",
              color: "#1f2937",
            }}
          >
            Let’s make your day a whole lot easier.
          </p>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 20px",
              color: "#0f172a",
              fontWeight: 700,
            }}
          >
            Agent’s Elite Tech Team
          </p>
        </div>

        <div style={{ padding: "0 36px 32px" }}>
          <Img
            src={footerImageUrl}
            alt="Agent's Elite Tech footer"
            style={{
              width: "100%",
              borderRadius: 16,
              border: "1px solid #e2e8f0",
              boxShadow: "0 10px 28px rgba(15, 23, 42, 0.15)",
            }}
          />
        </div>
      </div>
    </div>
  );
};
