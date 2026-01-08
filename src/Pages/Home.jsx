import { Hero } from "../components/Herosec/Hero";
import { About } from "../components/About/About";
import { Things } from "../components/Things/Things";
import { Image } from "../components/image-sec/Image";
import { Content } from "../components/content/Content";
import { Contact } from "../components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Things />
      <Image />
      <Content />
      <Contact />
    </>
  );
}
