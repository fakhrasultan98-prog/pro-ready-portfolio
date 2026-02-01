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
            backgroundImage: "url('/aa.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Overlay for text readability */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(255,255,255,0.3)", // reduce opacity for clarity
            }}
          ></div>

          {/* Page content */}
          <div
            style={{
              position: "relative", // keep content above overlay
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
              }}
            >
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
