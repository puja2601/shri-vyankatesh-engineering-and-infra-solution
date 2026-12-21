import React from "react";

import Headline from "../components/Headline";
import About from "./About";
import ProdSec from "../components/ProdSec";
import MheProdSec from "../components/ProdSec";
import InfraProdSec from "../components/InfraProdSec";
import GetInTouch from "../components/GetInTouch";

const Hero = () => {
  return (
    <>
      <div className="relative min-h-[85vh] sm:min-h-[90vh] md:min-h-screen w-full bg-[url('/images/hero.jpg')] bg-cover bg-center bg-no-repeat flex items-center">
        {/* Navy Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#00183b]/95 via-[#002252]/80 to-[#002252]/30 md:from-[#00183b]/90 md:via-[#002252]/70 md:to-transparent z-10" />
        <Headline />
      </div>
      <About />
      <ProdSec />
      <GetInTouch />
    </>
  );
};

export default Hero;
