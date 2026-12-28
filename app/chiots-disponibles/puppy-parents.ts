export type PuppyParentProfile = {
    role: "Mère" | "Père";
    name: string;
    image?: string;
    description: string;
    href: string;
};

function getReproductorAnchorId(name: string) {
    return name.replace(/['"]/g, "").trim().toLowerCase().replace(/\s+/g, "-");
}

export const puppyParentProfilesByLabel: Record<string, PuppyParentProfile[]> = {
    "Parents : TEMPÊTE & INUK": [
        { role: "Mère", name: "Tempête", image: "/pages/reproducteurs/tempete-pomeranien-marquage-husky-1.webp", description: "Femelle Spitz nain Poméranien à marquage Husky", href: "/femelles-reproductrices#tempête-poméranien" },
        { role: "Père", name: "Inuk", image: "/pages/reproducteurs/inuk-pomeranien-bleu-5.webp", description: "Mâle Spitz nain Poméranien bleu", href: "/femelles-reproductrices#inuk" },
    ],
    "Parents : BAMBOU & CHOUCHOU": [
        {
            role: "Mère",
            name: "Bambou",
            image: "/pages/reproducteurs/bambou-pomsky-toy-f5-2.webp",
            description: "Femelle Pomsky Toy F5",
            href: "/femelles-reproductrices#bambou",
        },
        {
            role: "Père",
            name: "Apache dit Chouchou",
            image: "/pages/reproducteurs/apache-pomsky-toy-micro-f5-2.webp",
            description: "Mâle Pomsky Toy Micro F5",
            href: "/femelles-reproductrices#apache",
        },
    ],
    "Parents : BULLE & LEGENDE": [
        { role: "Mère", name: "Bulle", image: "/pages/reproducteurs/bulle-pomeranien-marquage-husky-1.webp", description: "Femelle Spitz nain Poméranien à marquage Husky", href: "/femelles-reproductrices#bulle-poméranien" },
        { role: "Père", name: "Légende", image: "/pages/reproducteurs/legende-pomeranien-marquage-husky-7.webp", description: "Mâle Spitz nain Poméranien à marquage Husky", href: "/femelles-reproductrices#legende" },
    ],
    "Parents : SHANE & SKY": [
        {
            role: "Mère",
            name: "Shane",
            image: "/SHANE-pomsky-miniature-f3.webp",
            description: "Femelle Pomsky Miniature F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("SHANE")}`,
        },
        {
            role: "Père",
            name: "Sky",
            image: "/SKY-pomsky-miniature-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("SKY")}`,
        },
    ],
    "Parents : CHARM & BEAUTY": [
        {
            role: "Mère",
            name: "Beauty",
            image: "/BEAUTY-pomsky-miniature-f4.webp",
            description: "Femelle Pomsky F4",
            href: `/femelles-reproductrices#${getReproductorAnchorId("BEAUTY")}`,
        },
        {
            role: "Père",
            name: "Charm",
            image: "/pages/reproducteurs/CHARM-pomsky-toy-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("CHARM")}`,
        },
    ],
    "Parents : SKY & SALLY": [
        {
            role: "Mère",
            name: "Sally",
            image: "/SALLY-pomsky-miniature.webp",
            description: "Femelle Pomsky Miniature",
            href: `/femelles-reproductrices#${getReproductorAnchorId("SALLY")}`,
        },
        {
            role: "Père",
            name: "Sky",
            image: "/SKY-pomsky-miniature-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("SKY")}`,
        },
    ],
    "Parents : INUIT & MOGU": [
        {
            role: "Mère",
            name: "Mogu",
            image: "/MOGU-pomsky-miniature-f4.webp",
            description: "Femelle Pomsky F4",
            href: `/femelles-reproductrices#${getReproductorAnchorId("MOGU")}`,
        },
        {
            role: "Père",
            name: "Inuit",
            image: "/INUIT-pomsky-toy-f5.webp",
            description: "Mâle Pomsky F5",
            href: `/femelles-reproductrices#${getReproductorAnchorId("INUIT")}`,
        },
    ],
    "Parents : CHARM & ALOU": [
        {
            role: "Mère",
            name: "Alou",
            image: "/ALOU-pomsky-toy-f3.webp",
            description: "Femelle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("ALOU")}`,
        },
        {
            role: "Père",
            name: "Charm",
            image: "/pages/reproducteurs/CHARM-pomsky-toy-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("CHARM")}`,
        },
    ],
    "Parents : PWEEK & CHARM": [
        {
            role: "Mère",
            name: "Pweek",
            image: "/PWEEK-pomsky-toy-f3.webp",
            description: "Femelle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("PWEEK")}`,
        },
        {
            role: "Père",
            name: "Charm",
            image: "/pages/reproducteurs/CHARM-pomsky-toy-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("CHARM")}`,
        },
    ],
    "Parents : WILLOW & BANDIT": [
        {
            role: "Mère",
            name: "Baïkal",
            image: "/WILLOW-pomsky-toy-f2.webp",
            description: "Femelle Pomsky F2",
            href: `/femelles-reproductrices#${getReproductorAnchorId("BAÏKAL")}`,
        },
        {
            role: "Père",
            name: "Bandit",
            image: "/BANDIT-pomsky-toy-f5.webp",
            description: "Mâle Pomsky F5",
            href: `/femelles-reproductrices#${getReproductorAnchorId("BANDIT")}`,
        },
    ],
    "Parents : SHADOW & CHARM": [
        {
            role: "Mère",
            name: "Shadow",
            image: "/SHADOW-pomsky-F4.webp",
            description: "Femelle Pomsky Miniature F4",
            href: `/femelles-reproductrices#${getReproductorAnchorId("SHADOW")}`,
        },
        {
            role: "Père",
            name: "Charm",
            image: "/pages/reproducteurs/CHARM-pomsky-toy-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("CHARM")}`,
        },
    ],
    "Parents : CHARM & DOLLY": [
        {
            role: "Mère",
            name: "Dolly",
            description: "Femelle Pomsky",
            href: "/femelles-reproductrices",
        },
        {
            role: "Père",
            name: "Charm",
            image: "/pages/reproducteurs/CHARM-pomsky-toy-f3.webp",
            description: "Mâle Pomsky F3",
            href: `/femelles-reproductrices#${getReproductorAnchorId("CHARM")}`,
        },
    ],
};

export function getPuppyParentProfiles(parentLabel: string) {
    return puppyParentProfilesByLabel[parentLabel] ?? [];
}
