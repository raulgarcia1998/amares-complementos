import { Analytics } from '@vercel/analytics/react';
import { Navegacion } from './componentes/Navegacion';
import { Hero } from './componentes/Hero';
import { FranjaOscura } from './componentes/FranjaOscura';
import { BisagraLuz } from './componentes/BisagraLuz';
import { Catalogo } from './componentes/Catalogo';
import { Historia } from './componentes/Historia';
import { Cierre } from './componentes/Cierre';
import { Instagram } from './componentes/Instagram';
import { PieDePagina } from './componentes/PieDePagina';

function App() {
  return (
    <>
      <Navegacion />
      <main>
        <Hero />
        <FranjaOscura />
        <BisagraLuz />
        <Catalogo />
        <Historia />
        <Cierre />
        <Instagram />
      </main>
      <PieDePagina />
      <Analytics />
    </>
  );
}

export default App;
