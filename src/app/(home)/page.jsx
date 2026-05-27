import AboutSec from "../Components/AboutSec";
import ContactSec from "../Components/ContactSec";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import HeroSec from "../Components/HeroSec";
import OurClients from "../Components/OurClients";
import OurPartners from "../Components/OurPartners";
import ProjectsSec from "../Components/ProjectsSec";
import Stats from "../Components/Stats";


export default function Home() {
  return (
    <>
      <Header />
      <div className="flex flex-col ">
        <HeroSec />
        <ProjectsSec />
        <AboutSec />
        <Stats />
        <OurClients />
        <OurPartners />
        <ContactSec />
        <Footer />
      </div>
    </>
  );
}
