import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Lab from "@/components/Lab";
import Stack from "@/components/Stack";
import Research from "@/components/Research";
import Credentials from "@/components/Credentials";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import PortfolioExperience from "@/components/PortfolioExperience";
import LatestPosts from "@/components/LatestPosts";

export default function Home() {
  return (
    <PortfolioExperience>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Research />
        <Credentials />
        <Work />
        <Stack />
        <Background />
        <Lab />
        <LatestPosts />
      </main>
      <Contact />
    </PortfolioExperience>
  );
}
