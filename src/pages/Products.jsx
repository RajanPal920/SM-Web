import PageHeader from "../components/PageHeader";
import ProductsSection from "../components/Products";
import IndustriesWeServe from "../components/IndustriesWeServe";
import ProductsHero from "../components/products/ProductsHero";
import CTA from "../components/CTA";
import ProductsGrid from "../components/products/ProductsGrid";

export default function Products() {
    return (
        <>
            {/* <PageHeader
                eyebrow="Products"
                title="Our Product Range"
                description="Rod & Bar · Buttweld Fittings · Pipes · Wire · Sheet & Plate · Flanges — manufactured to I.S, AGMA and DIN standards."
            /> */}
            <ProductsHero />
            <ProductsGrid />
            {/* <ProductsSection /> */}
            <CTA />

        </>
    );
}