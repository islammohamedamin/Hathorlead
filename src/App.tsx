import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/layout/Header';
import { Seo } from './components/Seo';
import { Footer } from './components/layout/Footer';
import WhatsAppButton from './components/ui/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { AttractionsPage } from './pages/AttractionsPage';
import { AttractionDetailPage } from './pages/AttractionDetailPage';
import { ShoppingPage } from './pages/ShoppingPage';
import { ShoppingDetailPage } from './pages/ShoppingDetailPage';
import { ContactPage } from './pages/ContactPage';
import { BookTripPage } from './pages/BookTripPage';


function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Seo />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/attractions" element={<AttractionsPage />} />
                <Route path="/attractions/:id" element={<AttractionDetailPage />} />
                <Route path="/shopping" element={<ShoppingPage />} />
                <Route path="/shopping/:id" element={<ShoppingDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/book-trip" element={<BookTripPage />} />

              </Routes>
            </main>
            <Footer />

            {/* Floating WhatsApp Button - appears on all pages */}
            <WhatsAppButton />
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;