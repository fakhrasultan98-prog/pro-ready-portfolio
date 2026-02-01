import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div
          style={{
            minHeight: "100vh",
            position: "relative",
            backgroundImage: "url('/hero.jpg')", // Dark themed image
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            color: "#fff", // Default text white
          }}
        >
          {/* Overlay for readability */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.4)", // dark overlay for contrast
            }}
          ></div>

          {/* Page content */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Navbar />
            <main
              style={{
                flex: 1,
                padding: "40px",
                textAlign: "center",
              }}
            >
              <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "15px" }}>
                Hi, I’m <span style={{ color: "#2563eb" }}>Fakhra Sultan</span>
              </h1>

              <p style={{ fontSize: "22px", fontWeight: "600", marginBottom: "20px", color: "#fff" }}>
                Next.js Developer • AI Automation Builder
              </p>

              <p style={{ fontSize: "18px", lineHeight: 1.7, maxWidth: "700px", margin: "0 auto 30px", color: "#fff" }}>
                I build <strong>clean</strong>, <strong>modern</strong> and <strong>production-ready</strong> web applications using Next.js, React, and modern frontend tools.
              </p>

              <div>
                <a
                  href="/projects"
                  style={{
                    padding: "14px 30px",
                    backgroundColor: "#2563eb",
                    color: "#fff",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    marginRight: "12px",
                    display: "inline-block",
                  }}
                >
                  View Projects
                </a>
                <a
                  href="/contact"
                  style={{
                    padding: "14px 30px",
                    border: "2px solid #2563eb",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    color: "#fff",
                    display: "inline-block",
                  }}
                >
                  Contact Me
                </a>
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
