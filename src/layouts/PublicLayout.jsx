/**
 * Layout público
 * Contiene la estructura base del sitio:
 * Header + contenido principal + Footer
 */

import Header from "../components/navigation/Header";
import Footer from "../components/navigation/Footer";

function PublicLayout({ children }) {
  return (
    <>
      <Header />

      <main className="container">
        {children}
      </main>

      <Footer />
    </>
  );
}

export default PublicLayout;
