// export default function Hero() {
//   return (
//     <section>
//       <h1>Namratha reddy Mukthapuram</h1>
//       <p>Hai, it's me namratha</p>
//     </section>
//   )
// }

import React from "react";
import "../styles/Hero.css";
import { TypeAnimation } from "react-type-animation";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import FadeInSection from "./FadeInSection";
import ParticlePortrait from "./ParticlePortrait";

const Hero = () => {
  return (
    <div id="intro">
      {/* <div className="intro-simulation">
        <ParticlePortrait />
      </div> */}
      <div className="intro-block">
        <div className="intro-title">
          {"hi, "}
          <span className="intro-name">
            <TypeAnimation
              sequence={["namratha"]}
              wrapper="span"
              cursor={false}
              repeat={0}
            />
          </span>
          {" here."}
          <span className="intro-cursor">|</span>
        </div>
        <FadeInSection>
          <div className="intro-desc">
          a Computer Science graduate student passionate about building efficient, 
          scalable software with C++, Java, and JavaScript.
           I love turning ideas into real projects, from file system simulators to machine learning models.
          </div>
          <a href="mailto:namratha.reddy02@gmail.com" className="intro-contact">
            <EmailRoundedIcon />
            {" Say hi!"}
          </a>
        </FadeInSection>
      </div>
    </div>
  );
};

export default Hero;