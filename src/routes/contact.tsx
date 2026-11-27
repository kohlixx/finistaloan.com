import { createFileRoute } from "@tanstack/react-router";
import { ContactBlock } from "@/components/site/ContactBlock";
import { PageHero } from "@/components/site/PageHero";
import { pageMeta, organizationSchema } from "@/lib/seo";
import image from "@/assets/fininsta-home.jpg";

export const Route = createFileRoute("/contact")({
    head: () => ({
        meta: pageMeta(
            "Contact FININSTA",
            "Contact FININSTA at FININSTA, 9TH FLOOR, TS-923, Galaxy Blue Sapphire Plaza, Sector 4, Ghaziabad, Uttar Pradesh 201016 for loan, insurance and investment guidance in Delhi NCR and across India."
        ),
        scripts: [{ type: "application/ld+json", children: JSON.stringify(organizationSchema) }]
    }),
    component: Contact
});

function Contact() {
    return (
        <>
            <PageHero
                eyebrow="Contact us"
                title="Tell us what you are planning"
                description="A home, a vehicle, business growth or stronger financial protection—start with a free conversation."
                image={image}
            />
            <section id="details" className="section">
                <div className="container-wide">
                    <ContactBlock />
                    <div className="mt-12 overflow-hidden rounded-lg border">
                        <iframe
                            title="FININSTA, 9TH FLOOR, TS-923, Galaxy Blue Sapphire Plaza, Sector 4, Ghaziabad, Uttar Pradesh 201016"
                            src="https://www.google.com/maps?q=FININSTA%2C%209TH%20FLOOR%2C%20TS-923%2C%20Galaxy%20Blue%20Sapphire%20Plaza%2C%20Sector%204%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201016&output=embed"
                            className="h-[360px] w-full"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
