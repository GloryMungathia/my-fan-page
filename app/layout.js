import "./globals.css";
import Nav from "./components/Nav";
import "./components/Card";

export const metadata = {
  title: "My Fan Page",
  description: "A page about the things I love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <footer style={{ marginTop: "3rem", textAlign: "center", color: "#ee1ba1" }}>
          Built by Sheri ✌🏾🍀 
        </footer>
      </body>
    </html>
  );
}