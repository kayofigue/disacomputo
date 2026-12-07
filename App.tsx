import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Company } from './pages/Company';
import { Alian } from './pages/Alian';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/alian" element={<Alian />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
