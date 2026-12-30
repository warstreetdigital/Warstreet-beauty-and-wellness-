/* =====================================================================
   BEAUTY & WELLNESS EXPERIENCE — PLATFORM & BUSINESS REGISTRY
   Separate configuration module loaded before the shared application.
   To onboard a new business, add a new slug key to BUSINESS_REGISTRY.
   ===================================================================== */

window.PLATFORM_CONFIG = {
    name: "Beauty & Wellness Experience",
    domain: "beautyandwellness.enterharare.online",
    tagline: "A digital experience for beauty, grooming and wellness businesses.",
    statusNote: "Welcoming participating salons, barbershops, spas, and wellness studios.",
    signature: "Powered by Warstreet Experience Model",
    themeStorageKey: "bw_experience_platform_theme",
    previewDefaultSlug: "emiliana-hair-for-her"
};

window.BUSINESS_REGISTRY = {
    "emiliana-hair-for-her": {
        slug: "emiliana-hair-for-her",
        active: true,
        name: "Emiliana Hair for Her",
        headingText: "EMILIANA HAIR FOR HER",
        monogram: "EH",
        tagline: "Sisterlocks Specialist",
        description: "Emiliana Hair for Her — Dedicated Sisterlocks specialist offering tailored natural hair care and consultation. Call or WhatsApp 0776188402.",
        displayPhone: "0776188402",
        telHref: "tel:+263776188402",
        whatsappDigits: "263776188402",
        logoUrl: "", // Set to Emiliana's logo image path or URL when supplied
        storageKey: "emiliana_hair_theme",
        hours: {
            openHour: 8,
            openMinute: 0,
            closeHour: 17,
            closedLabel: "OPENS AT 8AM",
            openLabel: "Open now",
            scheduleText: "08:00 \u2013 17:00 schedule"
        },
        copy: {
            finalTopSub: "Emiliana Hair for Her",
            finalMainTitleHtml: "Sisterlocks.<br>Naturally Timeless.",
            finalFooter: "Sisterlocks Specialist \u2022 0776188402",
            servicesTitle: "Services & Prices",
            servicesSubtitle: "Sisterlocks specialist menu & gallery",
            emptyGalleryTitle: "Gallery & Menu Coming Soon",
            emptyGalleryBody: "This space is ready for Emiliana Hair for Her\u2019s Sisterlocks photographs, services, and pricing. Message directly for current consultation and service details.",
            availabilityTitle: "View Availability",
            availabilitySubtitle: "Select a preferred date to inquire directly",
            availabilityDisclaimer: "Exact Sisterlocks openings are confirmed directly by Emiliana. Select your preferred date above and send a quick WhatsApp message.",
            connectSubtitle: "Emiliana Hair for Her \u2022 Sisterlocks Specialist",
            shareText: "Experience specialist Sisterlocks care at Emiliana Hair for Her.",
            whatsappInquiryIntro: "I would like to inquire about Sisterlocks services",
            whatsappAvailabilityIntro: "I would like to check Sisterlocks appointment availability"
        },
        theme: {
            dark: {
                "--bg": "#0c1310",
                "--bg-ambient": "#060a08",
                "--surface": "#121c18",
                "--surface-card": "#182520",
                "--border": "rgba(154, 107, 142, 0.24)",
                "--border-hover": "rgba(154, 107, 142, 0.5)",
                "--text-primary": "#f8f5f2",
                "--text-secondary": "rgba(248, 245, 242, 0.78)",
                "--accent": "#b380a5",
                "--accent-secondary": "#2e6b53",
                "--accent-glow": "rgba(46, 107, 83, 0.35)",
                "--strip-lighting": "rgba(179, 128, 165, 0.12)",
                "--overlay-grad": "linear-gradient(to bottom, rgba(12,19,16,0.48) 0%, rgba(12,19,16,0.12) 40%, rgba(12,19,16,0.72) 75%, rgba(12,19,16,0.98) 100%)",
                "--phone-bezel": "#0f1714",
                "--phone-shadow": "0 35px 70px rgba(0, 0, 0, 0.8)",
                "--placeholder-bg": "radial-gradient(circle at 30% 25%, rgba(46, 107, 83, 0.38) 0%, rgba(12, 19, 16, 0.94) 55%, rgba(109, 59, 94, 0.28) 100%)",
                "--btn-text": "#fbf8f5",
                "--btn-primary-bg": "linear-gradient(135deg, #2e6b53, #7a4b6e)"
            },
            light: {
                "--bg": "#f4f1f3",
                "--bg-ambient": "#f7f5f2",
                "--surface": "#ffffff",
                "--surface-card": "#f7f5f6",
                "--border": "rgba(31, 77, 58, 0.16)",
                "--border-hover": "rgba(109, 59, 94, 0.38)",
                "--text-primary": "#1a241f",
                "--text-secondary": "rgba(26, 36, 31, 0.76)",
                "--accent": "#6d3b5e",
                "--accent-secondary": "#1f4d3a",
                "--accent-glow": "rgba(109, 59, 94, 0.14)",
                "--strip-lighting": "rgba(31, 77, 58, 0.06)",
                "--overlay-grad": "linear-gradient(to bottom, rgba(244,241,243,0.35) 0%, rgba(244,241,243,0.08) 40%, rgba(244,241,243,0.68) 75%, rgba(244,241,243,0.98) 100%)",
                "--phone-bezel": "#ffffff",
                "--phone-shadow": "0 25px 60px rgba(31, 77, 58, 0.14)",
                "--placeholder-bg": "radial-gradient(circle at 30% 25%, rgba(31, 77, 58, 0.12) 0%, rgba(244, 241, 243, 0.96) 55%, rgba(109, 59, 94, 0.14) 100%)",
                "--btn-text": "#ffffff",
                "--btn-primary-bg": "linear-gradient(135deg, #1f4d3a, #6d3b5e)"
            }
        },
        campaigns: [
            { id: "slide_01", name: "", price: "", image: "" },
            { id: "slide_02", name: "", price: "", image: "" },
            { id: "slide_03", name: "", price: "", image: "" }
        ],
        services: [],
        socials: [
            { label: "Instagram", handle: "", url: "" },
            { label: "Facebook", handle: "", url: "" },
            { label: "TikTok", handle: "", url: "" }
        ]
    }

    /* Example template for future registered businesses:
    "another-hair-salon": {
        slug: "another-hair-salon",
        name: "Another Hair Salon",
        headingText: "ANOTHER HAIR SALON",
        monogram: "AH",
        tagline: "Hair Studio",
        description: "...",
        displayPhone: "...",
        telHref: "tel:...",
        whatsappDigits: "...",
        logoUrl: "",
        storageKey: "another_hair_salon_theme",
        hours: { openHour: 8, openMinute: 0, closeHour: 17, closedLabel: "OPENS AT 8AM", openLabel: "Open now", scheduleText: "08:00 \u2013 17:00 schedule" },
        copy: { ... },
        theme: { dark: { ... }, light: { ... } },
        campaigns: [ ... ],
        services: [ ... ],
        socials: [ ... ]
    }
    */
};
