import Water from "@/components/Water/Water";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster"
import Contact from "@/sections/Contact/Contact";
import Box from "@/components/Box/Box";

export const metadata: Metadata = {
    title: "Contact Us — AI & Cybersecurity",
    description:
        "Tell us about your project and we will get back to you in less than 24 hours. Book a call with the pdelabs team in Punta del Este, Uruguay, or write to us by email.",
    alternates: { canonical: "/contact" },
    openGraph: {
        url: "/contact",
        title: "Contact pdelabs — AI & Cybersecurity",
        description:
            "Tell us about your project and we will get back to you in less than 24 hours.",
    },
};

export default function ContactPage() {
    return (
        <main className="flex flex-col justify-between">
            <Toaster />
            <Water>
                <Box pt="4rem">
                    <Contact isPageHeading />
                </Box>
            </Water>
        </main>

    )
}
