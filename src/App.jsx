import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import WebDevelopment from './pages/WebDevelopment';
import DigitalMarketing from './pages/DigitalMarketing';
import CreativeStudio from './pages/CreativeStudio';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="web-development" element={<WebDevelopment />} />
            <Route path="digital-marketing" element={<DigitalMarketing />} />
            <Route path="creative-studio" element={<CreativeStudio />} />
            <Route path="case-studies" element={<CaseStudies />} />
            <Route path="start-project" element={<Contact />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;