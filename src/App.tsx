import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MoodSection } from './components/MoodSection';
import { MenuSection } from './components/MenuSection';
import { KitchenSection } from './components/KitchenSection';
import { WeeklyTrioSection } from './components/WeeklyTrioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { OrderStepsSection } from './components/OrderStepsSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  return (
    <>
      <a className="skip-link" href="#konten-utama">
        Langsung ke konten utama
      </a>
      <Navbar />
      <HeroSection />
      <main id="konten-utama">
        <MoodSection />
        <MenuSection />
        <KitchenSection />
        <WeeklyTrioSection />
        <TestimonialsSection />
        <OrderStepsSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
