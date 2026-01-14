import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Objectives from "./components/Objectives";
import LastEditionStats from "./components/LastEditionStats";
import Partners from "./components/Partners";
import Venue from "./components/Venue";
import NextYearStats from "./components/NextYearStats";
import ClosingCTA from "./components/ClosingCTA";
import VideoSection from "./components/VideoSection";

const App: React.FC = () => {
  return (
    <>
      <Hero title="Welcome to GlobalVillage" subtitle="Your community, your world" />     
     
      <VideoSection />

      <About />
      <Gallery />
      <Objectives />
      <LastEditionStats />
      <Partners />
      <Venue name= 'Movenpick' location= 'soussaa'/>
      <NextYearStats attendees={500} events={10}/>
      <ClosingCTA text="Join Now" onClick={() => alert('Clicked!')} />

    </>
  );
};

export default App;
