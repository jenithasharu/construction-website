import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import RequestQuotePage from './pages/RequestQuotePage.jsx';

// Sets up the shared site layout and page routes.
export default function App() {
  return <><Header /><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/services" element={<ServicesPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/request-quote" element={<RequestQuotePage />} /><Route path="*" element={<HomePage />} /></Routes><Footer /><WhatsAppButton /></>;
}
