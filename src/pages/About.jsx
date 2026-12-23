import PageHeader from "../components/PageHeader";
import AboutSection from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutHero from "../components/about/AboutHero";
import MissionVision from "../components/about/MissionVision";
import ResearchDevelopment from "../components/about/ResearchDevelopment";
import CTA from "../components/CTA"
export default function About() {
    return (
        <>
            {/* <PageHeader
                eyebrow="About Us"
                title="SM Metal Impex — An ISO 9001:2015 Certified Company"
                description="Authorised Manufacturer and exporter of IBR pipes, pipe fittings, flanges and a wide range of industrial metal products."
            /> */}
            <AboutHero />
            <AboutSection />
            <MissionVision />
            <ResearchDevelopment />

            <WhyChooseUs />
            <CTA />
        </>
    );
}