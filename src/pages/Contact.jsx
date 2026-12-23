import ContactForm from "../components/contact/ContactForm";
import ContactHero from "../components/contact/ContactHero";
import ContactInformation from "../components/contact/ContactInformation";
import ContactMap from "../components/contact/ContactMap";
import CTA from "../components/CTA";

export default function Contact() {
    return (
        <>
            <ContactHero />
            <ContactInformation />
            <ContactMap />

            <ContactForm />
            <CTA />
        </>
    );
}