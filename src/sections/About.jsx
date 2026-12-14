import { useRef, useState } from 'react';
import Globe from 'react-globe.gl';

import Button from '../components/Button.jsx';

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);
  const globeRef = useRef();

  const handleCopy = () => {
    navigator.clipboard.writeText('sahatushankar234@gmail.com');
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Hi, I’m Tushankar Saha</p>
              <p className="grid-subtext">
                A Full Stack &amp; Mobile Developer with 1+ year of professional experience at Kyptronix LLP, shipping
                production web platforms and cross-platform mobile apps — from database to deploy.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Tech Stack</p>
              <p className="grid-subtext">
                React, Next.js and React Native on the front, Node.js, Express and MongoDB on the back — plus Java and
                Spring Boot for robust, scalable services.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-4">
          <div className="grid-container">
            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
              <Globe
                ref={globeRef}
                onGlobeReady={() => globeRef.current?.pointOfView({ lat: 22.58, lng: 88.46, altitude: 2.2 }, 1500)}
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[{ lat: 22.58, lng: 88.46, text: 'Kolkata, India', color: 'white', size: 15 }]}
              />
            </div>
            <div>
              <p className="grid-headtext">Flexible with time zones & locations</p>
              <p className="grid-subtext">I&apos;m based in Newtown, Kolkata and open to remote work worldwide.</p>
              
<a href="#contact">
  <Button name="Contact Me" isBeam containerClass="w-full mt-10" />
</a>



            </div>
          </div>
        </div>

        <div className="xl:col-span-2 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">My Passion for Coding</p>
              <p className="grid-subtext">
                I love solving real problems through code — whether that&apos;s AI job matching across Europe, an expense tracker that shows where every rupee goes, or a
                billing app that keeps a shopkeeper selling even when the internet drops. Programming isn&apos;t just my profession,
                it&apos;s my passion, and I&apos;m always exploring new technologies to sharpen my craft.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="assets/grid4.png"
              alt="grid-4"
              className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
            />

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact me</p>
              <div className="copy-container" onClick={handleCopy}>
                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt="copy" />
                <p className="lg:text-xl md:text-xl font-medium text-gray_gradient text-white">sahatushankar234@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;