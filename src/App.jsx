import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PresentationShell } from './components/PresentationShell';
import { deckMeta, slide2Data } from './data/slides';
import { Slide1Cover } from './sections/Slide1Cover';
import { Slide2Pendahuluan } from './sections/Slide2Pendahuluan';
import { Slide3Rumusan } from './sections/Slide3Rumusan';
import { Slide4TinjauanPustaka } from './sections/Slide4TinjauanPustaka';
import { Slide5PenelitianTerdahulu } from './sections/Slide5PenelitianTerdahulu';
import { Slide6HipotesisModel } from './sections/Slide6HipotesisModel';
import { Slide7Metode } from './sections/Slide7Metode';
import { Slide8Analisis } from './sections/Slide8Analisis';
import { Slide9Penutup } from './sections/Slide9Penutup';

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slide2Babak, setSlide2Babak] = useState(0);

  const totalBabak = slide2Data.tabs.length;

  const handleStepForward = useCallback(
    (index) => {
      if (index === 1 && slide2Babak < totalBabak - 1) {
        setSlide2Babak((prev) => prev + 1);
        return true;
      }
      return false;
    },
    [slide2Babak, totalBabak]
  );

  const handleStepBackward = useCallback(
    (index) => {
      if (index === 1 && slide2Babak > 0) {
        setSlide2Babak((prev) => prev - 1);
        return true;
      }
      return false;
    },
    [slide2Babak]
  );

  return (
    <MotionConfig reducedMotion="user">
      <PresentationShell
        slides={deckMeta.slides}
        shortTitle={deckMeta.headerLabel}
        onActiveIndexChange={setActiveIndex}
        onStepForward={handleStepForward}
        onStepBackward={handleStepBackward}
      >
        <Slide1Cover />
        <Slide2Pendahuluan
          isActive={activeIndex === 1}
          activeBabak={slide2Babak}
          onSelectBabak={setSlide2Babak}
        />
        <Slide3Rumusan />
        <Slide4TinjauanPustaka isActive={activeIndex === 3} />
        <Slide5PenelitianTerdahulu isActive={activeIndex === 4} />
        <Slide6HipotesisModel />
        <Slide7Metode isActive={activeIndex === 6} />
        <Slide8Analisis isActive={activeIndex === 7} />
        <Slide9Penutup />
      </PresentationShell>
    </MotionConfig>
  );
}

export default App;
