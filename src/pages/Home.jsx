import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Products from "../components/Products";
import About from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import Clients from "../components/Clients";
import IndustriesWeServe from "../components/IndustriesWeServe";
import CountriesWeExport from "../components/CountriesWeExport";
import CTA from "../components/CTA";

export default function Home() {
    return (
        <>
            <Hero />
            <Marquee />
            <Products />
            <About />
            <WhyChooseUs />
            <Clients />
            <IndustriesWeServe />
            <CountriesWeExport />
            <CTA />
        </>
    );
}