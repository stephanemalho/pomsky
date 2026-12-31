export type PuppyImage = {
    fit?: "cover" | "contain";
    src: string;
    thumbSrc?: string;
    sourceSrc?: string;
    avifSrc?: string;
    jpegSrc?: string;
    pngSrc?: string;
    alt: string;
};

export type Puppy = {
    name: string;
    coat: string;
    color: string;
    sexe: string;
    weight: string;
    parents: string;
    readyDate: string;
    departureDate?: string;
    age: string;
    size: string;
    ruler: string;
    description: string;
    health?: string[];
    highlights: string[];
    images: PuppyImage[];
    video?: { src: string; poster: string };
    linkTo: string;
    isReserved?: boolean;
    isReservationPending?: boolean;
    isAdopted?: boolean;
    price?: number;
    priceLabel?: string;
    priceCurrency?: string;
    priceIncludes?: string;
    priceValidUntil?: string;
    birthDate?: string;
    availableFrom?: string;
    updatedAt?: string;
    pedigree?: string;
    parentDnaTests?: string;
};

export type LitterCertification = {
    id: string;
    parentLabel: string;
    name: string;
    description: string;
    imageSrc: string;
    issuer: string;
    breeder: string;
    certificationIdentification: string;
    litterBirthDate: string;
    puppyNames: string[];
    parents: Array<{
        role: "Père" | "Mère";
        name: string;
        breed: string;
        generation: string;
        pedigree: string;
    }>;
};

const formUrls = {
    charmBeauty: "https://forms.gle/vk4BX8T1ifDXug8TA",
    skySally: "https://forms.gle/av3Tv3bbZ6T8ZF4Z7",
    inuitMogu: "https://forms.gle/7a9kRVTysftzNGwS7",
    charmAlou: "https://forms.gle/7o7g6MptyDDkP611A",
    pweekCharm: "https://forms.gle/DJCcN9iHtUSCAhZE7",
    // TODO : formulaires Google des portées Shadow & Charm et Charm & Dolly
    shadowCharm: "/contact",
    charmDolly: "/contact"
};

const defaultHealth = ["Suivi vétérinaire en cours"];

function puppyImages(
    name: string,
    files: string[],
    metadataFormat: "jpeg" | "png" = "jpeg",
    coverAlt?: string,
    coverFit?: PuppyImage["fit"]
): PuppyImage[] {
    return files.map((file, index) => {
        const hasAgeVariants = /-[67]semaines?\.webp$/.test(file);
        const hasDirectoryFormatVariants = file.includes("/webp/");

        return {
            ...(index === 0 && coverFit ? { fit: coverFit } : {}),
            src: `pages/puppies/${file}`,
            thumbSrc: `pages/puppies/${file.replace(".webp", "-sm.webp")}`,
            sourceSrc: `pages/puppies/${file}`,
            avifSrc: hasAgeVariants
                ? `pages/puppies/${file.replace(".webp", ".avif")}`
                : hasDirectoryFormatVariants
                  ? `pages/puppies/${file.replace("/webp/", "/avif/").replace(".webp", ".avif")}`
                  : undefined,
            jpegSrc: hasAgeVariants
                ? `pages/puppies/${file.replace(".webp", ".jpeg")}`
                : hasDirectoryFormatVariants
                  ? `pages/puppies/${file.replace("/webp/", "/jpeg/").replace(".webp", ".jpeg")}`
                  : undefined,
            pngSrc:
                metadataFormat === "png"
                    ? hasAgeVariants
                        ? `pages/puppies/${file.replace(".webp", ".png")}`
                        : hasDirectoryFormatVariants
                          ? `pages/puppies/${file.replace("/webp/", "/png/").replace(".webp", ".png")}`
                          : undefined
                    : undefined,
            alt: index === 0 && coverAlt ? coverAlt : `${name}, chiot Pomsky Royal POMSKY - photo ${index + 1}`
        };
    });
}

export const litterCertifications: LitterCertification[] = [
    {
        id: "declaration-portee-charm-beauty",
        parentLabel: "Parents : CHARM & BEAUTY",
        name: "Déclaration de portée FFP Charm et Beauty",
        description:
            "Déclaration de portée établie par la Fédération Française du Pomsky pour la portée Charm et Beauty née le 24 avril 2026.",
        imageSrc:
            "/pages/puppies/fiche-administrative-mariage-pomsky-f4-et-pomsky-f3.webp",
        issuer: "Fédération Française du Pomsky",
        breeder: "Élevage Royal Pomsky",
        certificationIdentification: "DP FFP 2026.080-083",
        litterBirthDate: "2026-04-24",
        puppyNames: ["SANO", "KIRO", "NAYA", "LUMA"],
        parents: [
            {
                role: "Père",
                name: "Paramount Pomsky Charm",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "CE FFP 2025.059"
            },
            {
                role: "Mère",
                name: "Royal Pomsky Beauty",
                breed: "Pomsky",
                generation: "F4",
                pedigree: "CG FFP 2025.159"
            }
        ]
    },
    {
        id: "declaration-portee-sky-sally",
        parentLabel: "Parents : SKY & SALLY",
        name: "Fiche administrative Sky et Sally",
        description:
            "Fiche administrative de la portée Sky et Sally née le 28 avril 2026, consultable pour les familles intéressées par cette portée.",
        imageSrc: "/pages/puppies/fiche-administrative-sky-et-sally.webp",
        issuer: "Fédération Française du Pomsky",
        breeder: "Élevage Royal Pomsky",
        certificationIdentification: "Fiche administrative Sky et Sally",
        litterBirthDate: "2026-04-28",
        puppyNames: [
            "AÏKA",
            "BALTO",
            "LOUP",
            "LUNA",
            "LUMA",
            "MIYU",
            "ORION",
            "SORA"
        ],
        parents: [
            {
                role: "Père",
                name: "Sky",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "Pédigrée FFP"
            },
            {
                role: "Mère",
                name: "Sally",
                breed: "Pomsky",
                generation: "Miniature",
                pedigree: "Pédigrée FFP"
            }
        ]
    },
    {
        id: "declaration-portee-inuit-mogu",
        parentLabel: "Parents : INUIT & MOGU",
        name: "Fiche administrative Inuit et Mogu",
        description:
            "Fiche administrative de la portée Inuit et Mogu née le 27 avril 2026, présentée avec les chiots de cette portée.",
        imageSrc:
            "/pages/puppies/fiche-administrative-mariage-inuit-et-mogu.webp",
        issuer: "Fédération Française du Pomsky",
        breeder: "Élevage Royal Pomsky",
        certificationIdentification: "Fiche administrative Inuit et Mogu",
        litterBirthDate: "2026-04-27",
        puppyNames: ["BAÏKAL", "INUIT", "KIT", "STAR"],
        parents: [
            {
                role: "Père",
                name: "Inuit",
                breed: "Pomsky",
                generation: "F5",
                pedigree: "Pédigrée FFP"
            },
            {
                role: "Mère",
                name: "Mogu",
                breed: "Pomsky",
                generation: "F4",
                pedigree: "Pédigrée FFP"
            }
        ]
    },
    {
        id: "declaration-portee-charm-alou",
        parentLabel: "Parents : CHARM & ALOU",
        name: "Fiche administrative Charm et Alou",
        description:
            "Fiche administrative de la portée Charm et Alou née le 30 avril 2026, consultable depuis les fiches des chiots concernés.",
        imageSrc: "/pages/puppies/fiche-administrative-charm-et-alou.webp",
        issuer: "Fédération Française du Pomsky",
        breeder: "Élevage Royal Pomsky",
        certificationIdentification: "Fiche administrative Charm et Alou",
        litterBirthDate: "2026-04-30",
        puppyNames: ["AMAROK", "ALASKA", "INUK", "ALOU JUNIOR"],
        parents: [
            {
                role: "Père",
                name: "Paramount Pomsky Charm",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "CE FFP 2025.059"
            },
            {
                role: "Mère",
                name: "Alou",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "Pédigrée FFP"
            }
        ]
    },
    {
        id: "declaration-portee-pweek-charm",
        parentLabel: "Parents : PWEEK & CHARM",
        name: "Fiche administrative Pweek et Charm",
        description:
            "Fiche administrative de la portée Pweek et Charm, consultable depuis les fiches des chiots concernés.",
        imageSrc:
            "/pages/puppies/fiche-administrative-mariage-pweek-et-charm.webp",
        issuer: "Fédération Française du Pomsky",
        breeder: "Élevage Royal Pomsky",
        certificationIdentification: "Fiche administrative Pweek et Charm",
        litterBirthDate: "2026-05-09",
        puppyNames: ["AMBRE", "RÉMUS", "LOKI", "BELLATRIX", "ARCANA"],
        parents: [
            {
                role: "Père",
                name: "Paramount Pomsky Charm",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "CE FFP 2025.059"
            },
            {
                role: "Mère",
                name: "Pweek",
                breed: "Pomsky",
                generation: "F3",
                pedigree: "Pédigrée FFP"
            }
        ]
    }
];

export const bambouChouchouDepartureDate = "4 février 2027";

const puppiesUnsorted: Puppy[] = [
    {
        name: "PEARL",
        updatedAt: "2026-12-28",
        coat: "Spitz nain Poméranien à marquage Husky",
        color: "Noir et blanc",
        sexe: "Femelle",
        size: "Spitz nain Poméranien",
        ruler: "Marquage Husky",
        weight: "Poids adulte à préciser",
        parents: "Parents : TEMPÊTE & INUK",
        parentDnaTests: "Embark",
        readyDate: "Disponible à la réservation",
        age: "Née le 14 novembre 2026",
        birthDate: "2026-11-14",
        departureDate: "2 février 2027",
        description:
            "Pearl est une femelle Spitz nain Poméranien née le 14 novembre 2026. Son marquage Husky se reconnaît aux deux touches de blanc au-dessus des yeux et au masque sombre qui descend vers son museau. Elle a le même caractère que son frère Cheppy. Leurs parents, Tempête et Inuk, ont tous les deux passé un test ADN Embark.",
        highlights: ["Femelle", "Spitz nain Poméranien", "Noir et blanc", "Marquage Husky"],
        images: puppyImages("Pearl", [
            "pearl-pomeranien-1.webp",
            "pearl-pomeranien-2.webp",
        ], "jpeg", "Pearl, femelle Spitz nain Poméranien à marquage Husky, assise dans un décor de Noël", "contain"),
        linkTo: "/contact",
    },
    {
        name: "CHEPPY",
        updatedAt: "2026-12-28",
        coat: "Spitz nain Poméranien à marquage Husky",
        color: "Bleu et blanc",
        sexe: "Mâle",
        size: "Spitz nain Poméranien",
        ruler: "Marquage Husky",
        weight: "Poids adulte à préciser",
        parents: "Parents : TEMPÊTE & INUK",
        parentDnaTests: "Embark",
        readyDate: "Disponible à la réservation",
        age: "Né le 14 novembre 2026",
        birthDate: "2026-11-14",
        description:
            "Cheppy est un mâle Spitz nain Poméranien. Son marquage Husky se dessine sur sa robe bleue et blanche. Deux petites marques claires soulignent ses sourcils et le blanc de ses joues se prolonge sur son poitrail et ses pattes avant. Ses parents, Tempête et Inuk, ont tous les deux passé un test ADN Embark.",
        highlights: ["Mâle", "Spitz nain Poméranien", "Bleu et blanc", "Marquage Husky"],
        images: puppyImages("Cheppy", [
            "cheppy-pomeranien-1.webp",
            "cheppy-pomeranien-2.webp",
        ], "jpeg", "Cheppy, Spitz nain Poméranien bleu et blanc à marquage Husky, vu de face", "contain"),
        linkTo: "/contact",
    },
    {
        name: "YUMI",
        price: 3500,
        priceCurrency: "EUR",
        updatedAt: "2026-12-31",
        coat: "Pomsky F6",
        color: "Chocolat et blanc",
        sexe: "Femelle",
        size: "Toy ou Miniature (estimation)",
        ruler: "Pelage fluffy",
        weight: "Poids adulte à préciser",
        parents: "Parents : BAMBOU & CHOUCHOU",
        readyDate: "Disponible à la réservation",
        age: "Née le 3 décembre 2026",
        birthDate: "2026-12-03",
        departureDate: bambouChouchouDepartureDate,
        parentDnaTests: "Embark et Antagène",
        description:
            "Yumi est une femelle Pomsky F6 née le 3 décembre 2026. Deux petites touches de blanc au-dessus de ses yeux marron clair aux reflets ambrés se détachent sur son masque chocolat. Son pelage fluffy forme une collerette blanche autour de ses joues. Sa mère Bambou et son père Apache, dit Chouchou, ont tous deux passé les tests ADN Embark et Antagène.",
        highlights: ["Pomsky F6", "Robe chocolat et blanche", "Yeux marron clair aux reflets ambrés", "Pelage fluffy"],
        images: puppyImages("Yumi", [
            "yumi-pomsky-f6-20261231-1-v2.webp",
            "yumi-pomsky-f6-20261231-2.webp",
            "yumi-pomsky-f6-20261231-3.webp",
            "yumi-pomsky-f6-20261231-4.webp",
            "yumi-pomsky-f6-20261231-5.webp",
            "yumi-pomsky-f6-20261231-6.webp",
            "yumi-pomsky-f6-20261231-7.webp",
            "yumi-pomsky-f6-20261231-8.webp",
            "yumi-pomsky-f6-20261231-9.webp",
        ], "jpeg", "Yumi, femelle Pomsky F6 chocolat et blanche, les pattes sur le bord d’une boîte cadeau verte", "contain"),
        video: {
            src: "/pages/puppies/yumi-pomsky-f6.mp4",
            poster: "/pages/puppies/yumi-pomsky-f6-20261231-1-v2.webp",
        },
        linkTo: "/contact",
    },
    {
        name: "BELLA",
        price: 5000,
        isReserved: true,
        updatedAt: "2026-12-31",
        coat: "Pomsky F6",
        color: "Noir et blanc",
        sexe: "Femelle",
        size: "Toy ou Miniature (estimation)",
        ruler: "Pelage fluffy",
        weight: "Poids adulte à préciser",
        parents: "Parents : BAMBOU & CHOUCHOU",
        readyDate: "Réservée",
        age: "Née le 3 décembre 2026",
        birthDate: "2026-12-03",
        departureDate: bambouChouchouDepartureDate,
        parentDnaTests: "Embark et Antagène",
        description:
            "Bella est une femelle Pomsky F6 née le 3 décembre 2026. Son pelage fluffy est noir et blanc. Une large marque blanche en forme de cœur se dessine sur son front, juste au-dessus du masque noir qui encadre ses yeux bleus. Sa mère Bambou et son père Apache, dit Chouchou, ont tous deux passé les tests ADN Embark et Antagène.",
        highlights: ["Pomsky F6", "Robe noire et blanche", "Yeux bleus", "Pelage fluffy"],
        images: puppyImages("Bella", [
            "bella-pomsky-f6-20261231-1.webp",
            "bella-pomsky-f6-20261231-2.webp",
            "bella-pomsky-f6-20261231-3.webp",
            "bella-pomsky-f6-20261231-4.webp",
            "bella-pomsky-f6-20261231-5.webp",
            "bella-pomsky-f6-20261231-6.webp",
            "bella-pomsky-f6-20261231-7.webp",
        ], "jpeg", "Bella, femelle Pomsky F6 noire et blanche aux yeux bleus, les pattes sur le bord d’une boîte cadeau verte", "contain"),
        linkTo: "/contact",
    },
    {
        name: "AMBRE",
        price: 5000,
        priceCurrency: "EUR",
        updatedAt: "2026-12-31",
        coat: "Pomsky F6",
        color: "Chocolat",
        sexe: "Femelle",
        size: "Toy ou Miniature (estimation)",
        ruler: "Pelage fluffy",
        weight: "Poids adulte à préciser",
        parents: "Parents : BAMBOU & CHOUCHOU",
        readyDate: "Disponible à la réservation",
        age: "Née le 3 décembre 2026",
        birthDate: "2026-12-03",
        departureDate: bambouChouchouDepartureDate,
        parentDnaTests: "Embark et Antagène",
        description:
            "Ambre est une femelle Pomsky F6 née le 3 décembre 2026. Deux marques chocolat soulignent ses yeux bleus, de chaque côté d’une large bande blanche qui descend jusqu’au museau. Son pelage fluffy forme une collerette claire autour de ses joues. Sa mère Bambou et son père Apache, dit Chouchou, ont tous deux passé les tests ADN Embark et Antagène.",
        highlights: ["Pomsky F6", "Robe chocolat", "Yeux bleus", "Pelage fluffy"],
        images: puppyImages("Ambre", [
            "ambre-pomsky-f6-20261231-couverture.webp",
            "ambre-pomsky-f6-20261231-1.webp",
            "ambre-pomsky-f6-20261231-3.webp",
            "ambre-pomsky-f6-20261231-4-v2.webp",
            "ambre-pomsky-f6-20261231-5.webp",
        ], "jpeg", "Ambre, femelle Pomsky F6 chocolat aux yeux bleus, couchée entre un père Noël et une maison en pain d’épices", "contain"),
        video: {
            src: "/pages/puppies/ambre-pomsky-f6.mp4",
            poster: "/pages/puppies/ambre-pomsky-f6-20261231-couverture.webp",
        },
        linkTo: "/contact",
    },
    {
        name: "ANOKI",
        price: 4000,
        updatedAt: "2026-12-31",
        coat: "Pomsky F6",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Toy ou Miniature (estimation)",
        ruler: "Pelage fluffy",
        weight: "Poids adulte à préciser",
        parents: "Parents : BAMBOU & CHOUCHOU",
        readyDate: "Disponible à la réservation",
        age: "Né le 3 décembre 2026",
        birthDate: "2026-12-03",
        departureDate: bambouChouchouDepartureDate,
        pedigree: "Fédération Française du Pomsky (FFP)",
        parentDnaTests: "Embark et Antagène",
        description:
            "Anoki est un mâle Pomsky F6 né le 3 décembre 2026. Son masque noir met en valeur ses yeux bleus. Une large bande blanche descend de son front jusqu’au museau. Son pelage fluffy est particulièrement fourni autour des joues et du poitrail. À l’âge adulte, Anoki devrait être de format Toy ou Miniature. Il possède un pedigree FFP. Sa mère Bambou et son père Apache, dit Chouchou, ont tous deux passé les tests ADN Embark et Antagène.",
        highlights: ["Pomsky F6", "Robe noire et blanche", "Yeux bleus", "Pelage fluffy", "Masque de type Husky"],
        images: puppyImages("Anoki", [
            "anoki-pomsky-f6-20261231-1.webp",
            "anoki-pomsky-f6-20261231-2.webp",
            "anoki-pomsky-f6-20261231-3.webp",
            "anoki-pomsky-f6-20261231-4.webp",
            "anoki-pomsky-f6-20261231-5.webp",
            "anoki-pomsky-f6-20261231-6.webp",
            "anoki-pomsky-f6-20261231-7.webp",
        ], "jpeg", "Anoki, chiot Pomsky F6 noir et blanc, les pattes sur le bord d’une boîte cadeau verte", "contain"),
        video: {
            src: "/pages/puppies/anoki-pomsky-f6.mp4",
            poster: "/pages/puppies/anoki-pomsky-f6-20261231-1.webp",
        },
        linkTo: "/contact",
    },
{
    "name": "NOXY",
    "price": 1500,
    "coat": "Spitz nain Poméranien à marquage Husky",
    "color": "Gris noir et blanc",
    "sexe": "Mâle",
    "weight": "Poids adulte estimé : 2 à 3 kg",
    "parents": "Parents : BULLE & LEGENDE",
    "readyDate": "Disponible",
    "age": "Date de naissance à préciser",
    "size": "Spitz nain Poméranien",
    "ruler": "Marquage Husky",
    "description": "Noxy est un mâle Spitz nain Poméranien à marquage Husky, issu de Bulle et Légende. Son pelage est gris, noir et blanc. Son poids adulte est estimé entre 2 et 3 kg, une estimation qui pourra évoluer avec sa croissance. Il est disponible : contactez-nous pour connaître les modalités de son adoption.",
    "highlights": [
        "Mâle",
        "Poméranien à marquage Husky",
        "Poids adulte estimé : 2 à 3 kg"
    ],
    "images": [
        {
            "src": "pages/puppies/noxy-pomeranien-20261231-1.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-20261231-1.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-20261231-1-sm.webp",
            "alt": "Noxy, Spitz nain Poméranien, parmi les balles multicolores",
            "fit": "contain"
        },
        {
            "src": "pages/puppies/noxy-pomeranien-20261231-2.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-20261231-2.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-20261231-2-sm.webp",
            "alt": "Portrait de Noxy de face en extérieur, les pattes sur une branche",
            "fit": "contain"
        },
        {
            "src": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-1.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-1.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-1-sm.webp",
            "alt": "Noxy, mâle Poméranien à marquage Husky gris, noir et blanc - photo 1",
            "fit": "contain"
        },
        {
            "src": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-2.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-2.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-2-sm.webp",
            "alt": "Noxy, mâle Poméranien à marquage Husky gris, noir et blanc - photo 2",
            "fit": "contain"
        },
        {
            "src": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-3.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-3.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-3-sm.webp",
            "alt": "Noxy, mâle Poméranien à marquage Husky gris, noir et blanc - photo 3",
            "fit": "contain"
        },
        {
            "src": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-4.webp",
            "sourceSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-4.webp",
            "thumbSrc": "pages/puppies/noxy-pomeranien-marquage-husky-20261123-4-sm.webp",
            "alt": "Noxy, mâle Poméranien à marquage Husky gris, noir et blanc - photo 4",
            "fit": "contain"
        }
    ],
    "video": {
        "src": "/pages/puppies/noxy-pomeranien-20261231.mp4",
        "poster": "/pages/puppies/noxy-pomeranien-20261231-1.webp"
    },
    "linkTo": "/contact",
    "updatedAt": "2026-12-31"
},
    {
        name: "SUNNY",
        price: 3500,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-11-12",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Lilac et blanc",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservé",
        age: "Né le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Sunny est un mâle Pomsky F4 né le 2 octobre 2026, issu de Shane et Sky. Sa robe lilac et blanche aux nuances douces est soulignée par un masque fleur de lys qui met en valeur ses yeux bleus. Son pelage polaire de type Husky lui donne une allure nordique. Son format adulte est estimé miniature.",
        highlights: [
            "Mâle",
            "Robe lilac et blanche",
            "Yeux bleus",
            "Masque fleur de lys",
            "Pelage polaire Husky",
            "Taille miniature à l'âge adulte"
        ],
        health: defaultHealth,
        images: puppyImages("SUNNY", [
            "2026-10/pomsky-male-sunny/webp/sunny-pomsky-lilac-20261112-1.webp",
            "2026-10/pomsky-male-sunny/webp/sunny-pomsky-lilac-20261112-2.webp",
            "2026-10/pomsky-male-sunny/webp/sunny-pomsky-lilac-20261112-3.webp",
            "2026-10/pomsky-male-sunny/webp/sunny-pomsky-lilac-20261112-4.webp"
        ], "jpeg", "Sunny, mâle Pomsky miniature lilac et blanc aux yeux bleus, masque fleur de lys et pelage polaire Husky", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-male-sunny/video/sunny-1937-20261103.mp4",
            poster: "/pages/puppies/2026-10/pomsky-male-sunny/webp/sunny-pomsky-lilac-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "BILLY",
        price: 2500,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-11-23",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Blanc polaire",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservé",
        age: "Né le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Billy est un mâle Pomsky F4 né le 2 octobre 2026, issu de Shane et Sky. Sa robe blanche polaire et ses yeux bruns lui donnent une expression douce. Son pelage polaire de type Husky souligne son allure nordique. Son format adulte est estimé miniature.",
        highlights: [
            "Mâle",
            "Robe blanche polaire",
            "Yeux bruns",
            "Pelage polaire Husky",
            "Taille miniature à l'âge adulte"
        ],
        health: defaultHealth,
        images: puppyImages("BILLY", [
            "2026-10/pomsky-male-billy/webp/billy-pomsky-blanc-polaire-20261112-v2-1.webp",
            "2026-10/pomsky-male-billy/webp/billy-pomsky-blanc-polaire-20261112-v2-2.webp"
        ], "jpeg", "Billy, mâle Pomsky miniature blanc polaire aux yeux bruns et au pelage polaire Husky", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-male-billy/video/billy-1935-20261103.mp4",
            poster: "/pages/puppies/2026-10/pomsky-male-billy/webp/billy-pomsky-blanc-polaire-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "SIRIUS",
        price: 3500,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-12-28",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Bleu et blanc",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservé",
        age: "Né le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Sirius est un mâle Pomsky F4 né le 2 octobre 2026, issu de Shane et Sky. Il se distingue par sa robe rare bleue et blanche et son masque bandit qui souligne ses yeux vairons. Son pelage polaire de type Husky met en valeur son allure nordique et les contrastes de sa robe. Son format adulte est estimé miniature.",
        highlights: [
            "Mâle",
            "Robe rare bleue et blanche",
            "Yeux vairons",
            "Masque bandit",
            "Pelage polaire Husky",
            "Taille miniature à l'âge adulte"
        ],
        health: defaultHealth,
        images: puppyImages("SIRIUS", [
            "2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-1.webp",
            "2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-2.webp",
            "2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-3.webp",
            "2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-4.webp",
            "2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-5.webp"
        ], "jpeg", "Sirius, mâle Pomsky miniature bleu et blanc aux yeux vairons, masque bandit et pelage polaire Husky", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-male-sirius/video/sirius-2504-20261123.mp4",
            poster: "/pages/puppies/2026-10/pomsky-male-sirius/webp/sirius-pomsky-bleu-20261129-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "ARCTIC",
        price: 3000,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-12-28",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Blanc polaire",
        sexe: "Femelle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservée",
        age: "Née le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Arctic est une femelle Pomsky F4 née le 2 octobre 2026, issue de Shane et Sky. Sa robe blanche polaire et ses yeux bleus lui donnent une allure nordique. Son pelage polaire de type Husky souligne son apparence de petit husky blanc. Son format adulte est estimé miniature.",
        highlights: [
            "Femelle",
            "Robe blanche polaire",
            "Yeux bleus",
            "Pelage polaire Husky",
            "Taille miniature à l'âge adulte"
        ],
        health: defaultHealth,
        images: puppyImages("ARCTIC", [
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-8.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-1.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-2.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-3.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-4.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-5.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-6.webp",
            "2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-7.webp"
        ], "jpeg", "Arctic, femelle Pomsky miniature blanche polaire aux yeux bleus et au pelage polaire Husky", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-femelle-arctic/video/arctic-2513-20261123.mp4",
            poster: "/pages/puppies/2026-10/pomsky-femelle-arctic/webp/arctic-pomsky-blanche-polaire-20261129-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "SNOW",
        price: 3000,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-12-28",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Blanc polaire",
        sexe: "Femelle",
        size: "Miniature",
        ruler: "Pelage fluffy",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservée",
        age: "Née le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Snow est une femelle Pomsky F4 née le 2 octobre 2026, issue de Shane et Sky. Sa robe blanche polaire met en valeur ses yeux bleus et son expression douce. Son pelage fluffy, dense et duveteux, lui donne une allure de petit ourson polaire. Son format adulte est estimé miniature.",
        highlights: [
            "Femelle",
            "Robe blanche polaire",
            "Yeux bleus",
            "Pelage fluffy",
            "Taille miniature à l'âge adulte"
        ],
        health: defaultHealth,
        images: puppyImages("SNOW", [
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-1.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-2.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-3.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-4.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-5.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-6.webp",
            "2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-7.webp"
        ], "jpeg", "Snow, femelle Pomsky miniature blanche polaire aux yeux bleus et au pelage fluffy", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-femelle-snow/video/snow-2498-20261123.mp4",
            poster: "/pages/puppies/2026-10/pomsky-femelle-snow/webp/snow-pomsky-blanche-polaire-20261129-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "COSMO",
        price: 3500,
        priceCurrency: "EUR",
        isReserved: true,
        updatedAt: "2026-11-16",
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Bleu et blanc",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage fluffy",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHANE & SKY",
        readyDate: "Réservé",
        age: "Né le 2 octobre 2026",
        birthDate: "2026-10-02",
        description:
            "Cosmo est un mâle Pomsky F4 né le 2 octobre 2026, issu de Shane et Sky. Il se distingue par sa robe rare bleue et blanche, son masque fleur de lys et ses yeux vairons. Son pelage fluffy, dense et duveteux, souligne son allure de petit husky. Cosmo ressemble beaucoup à son père Sky, dont il rappelle les traits et l'expression. Son format adulte est estimé miniature.",
        highlights: [
            "Mâle Pomsky F4",
            "Yeux vairons",
            "Pelage fluffy",
            "Robe rare bleue et blanche",
            "Masque fleur de lys",
            "Taille miniature à l'âge adulte",
            "Ressemble à son père Sky"
        ],
        health: defaultHealth,
        images: puppyImages("COSMO", [
            "2026-10/pomsky-male-cosmo/webp/cosmo-pomsky-f4-bleu-20261112-1.webp",
            "2026-10/pomsky-male-cosmo/webp/cosmo-pomsky-f4-bleu-20261112-2.webp",
            "2026-10/pomsky-male-cosmo/webp/cosmo-pomsky-f4-bleu-20261112-3.webp",
            "2026-10/pomsky-male-cosmo/webp/cosmo-pomsky-f4-bleu-20261112-4.webp"
        ], "jpeg", "Cosmo, chiot Pomsky F4 miniature bleu et blanc au pelage fluffy et au masque fleur de lys", "contain"),
        video: {
            src: "/pages/puppies/2026-10/pomsky-male-cosmo/video/cosmo-1950-20261103.mp4",
            poster: "/pages/puppies/2026-10/pomsky-male-cosmo/webp/cosmo-pomsky-f4-bleu-1.webp"
        },
        linkTo: "/contact"
    },
    {
        name: "SKY BLUE",
        isAdopted: true,
        isReserved: true,
        updatedAt: "2026-10-08",
        coat: "Pomsky F4+ (ADN Poméranian / Husky)",
        color: "Bleu",
        sexe: "Mâle",
        size: "Toy - Micro",
        ruler: "Pelage fluffy",
        weight: "3 kg adulte",
        parents: "Parents : WILLOW & BANDIT",
        readyDate: "Réservé",
        age: "Né le [date à préciser]",
        description:
            "Sky Blue est un mâle Pomsky F4+ issu de Willow et Bandit. Il présente des yeux gris, un pelage fluffy et une couleur bleu. Format Toy-micro.",
        highlights: [
            "Mâle",
            "Yeux gris",
            "Pelage fluffy",
            "Couleur bleue",
            "Taille Toy-micro"
        ],
        health: defaultHealth,
        images: puppyImages("SKY BLUE", [
            "2026-09/pomsky-fluffly-sky/webp/pomsky-fluffly-sky-1.webp",
            "2026-09/pomsky-fluffly-sky/webp/pomsky-fluffly-sky-2.webp",
            "2026-09/pomsky-fluffly-sky/webp/pomsky-fluffly-sky-3.webp",
            "2026-09/pomsky-fluffly-sky/webp/pomsky-fluffly-sky-4.webp"
        ]),
        linkTo: formUrls.pweekCharm
    },
    {
        name: "KIARA",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Femelle",
        size: "Toy",
        ruler: "Pelage fluffy",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHADOW & CHARM",
        updatedAt: "2026-10-16",
        readyDate: "Réservée",
        age: "Née en septembre 2026",
        description:
            "Kiara est une femelle Pomsky Toy F4 née en septembre 2026, issue de Shadow et Charm. Elle arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Femelle",
            "Noir et blanc",
            "Pelage fluffy",
            "Yeux bleus",
            "Lignée américaine",
            "Taille Toy"
        ],
        health: defaultHealth,
        pedigree: "Fédération Française du Pomsky",
        images: puppyImages("KIARA", [
            "pomsky-noir-blanc-kiara/webp/kiara-chiot-pomsky-f4-noir-blanc-yeux-bleus-couverture-20261008.webp",
            "pomsky-noir-blanc-kiara/webp/kiara-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-2-20261008.webp",
            "pomsky-noir-blanc-kiara/webp/kiara-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-3-20261008.webp",
        ], "jpeg", "Kiara, femelle Pomsky Toy F4 noire et blanche aux yeux bleus, assise chez Royal POMSKY", "contain"),
        linkTo: formUrls.shadowCharm
    },
    {
        name: "ATLAS",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "7 kg adulte (estimation)",
        parents: "Parents : SHADOW & CHARM",
        updatedAt: "2026-11-10",
        readyDate: "Réservé",
        age: "Né en septembre 2026",
        description:
            "Atlas est un mâle Pomsky miniature F4 né en septembre 2026, issu de Shadow et Charm. Il arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Mâle",
            "Noir et blanc",
            "Pelage polaire Husky",
            "Yeux particolor bleus",
            "Lignée américaine",
            "Taille miniature"
        ],
        health: defaultHealth,
        images: puppyImages("ATLAS", [
            "pomsky-noir-blanc-atlas/webp/atlas-chiot-pomsky-f4-noir-blanc-couverture-20261103.webp",
            "pomsky-noir-blanc-atlas/webp/atlas-chiot-pomsky-f4-noir-blanc-photo-2-20261016.webp",
            "pomsky-noir-blanc-atlas/webp/atlas-chiot-pomsky-f4-noir-blanc-photo-3-20261016.webp"
        ], "jpeg", "Atlas, chiot Pomsky F4 miniature noir et blanc aux yeux bleus, de face chez Royal POMSKY", "contain"),
        video: {
            src: "/pages/puppies/pomsky-noir-blanc-atlas/video/atlas-1669-20261103.mp4",
            poster: "/pages/puppies/pomsky-noir-blanc-atlas/webp/atlas-chiot-pomsky-f4-noir-blanc-couverture-20261103.webp"
        },
        linkTo: formUrls.shadowCharm
    },
    {
        name: "TOKYO",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Miniature",
        ruler: "Pelage fluffy",
        weight: "Poids adulte en cours d'estimation",
        parents: "Parents : SHADOW & CHARM",
        updatedAt: "2026-10-08",
        readyDate: "Réservé",
        age: "Né en septembre 2026",
        description:
            "Tokyo est un mâle Pomsky miniature F4 né en septembre 2026, issu de Shadow et Charm. Il arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Mâle",
            "Noir et blanc",
            "Pelage fluffy",
            "Yeux bleus",
            "Lignée américaine",
            "Taille miniature"
        ],
        health: defaultHealth,
        pedigree: "Fédération Française du Pomsky",
        images: puppyImages("TOKYO", [
            "pomsky-noir-blanc-tokyo/webp/tokyo-chiot-pomsky-f4-noir-blanc-yeux-bleus-couverture-20261008.webp",
            "pomsky-noir-blanc-tokyo/webp/pomsky-noir-blanc-tokyo-2.webp",
            "pomsky-noir-blanc-tokyo/webp/pomsky-noir-blanc-tokyo-3.webp"
        ], "jpeg", "Tokyo, chiot Pomsky F4 miniature noir et blanc aux yeux bleus, assis chez Royal POMSKY", "contain"),
        linkTo: formUrls.shadowCharm
    },
    {
        name: "NIKITA",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Femelle",
        size: "Miniature",
        ruler: "Pelage polaire Husky",
        weight: "7 kg adulte (estimation)",
        parents: "Parents : SHADOW & CHARM",
        updatedAt: "2026-11-03",
        readyDate: "Réservée",
        age: "Née en septembre 2026",
        description:
            "Nikita est une femelle Pomsky miniature F4 née en septembre 2026, issue de Shadow et Charm. Elle arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Femelle",
            "Noir et blanc",
            "Pelage polaire Husky",
            "Yeux bleus",
            "Lignée américaine",
            "Taille miniature"
        ],
        health: defaultHealth,
        images: puppyImages("NIKITA", [
            "pomsky-noir-blanc-nikita/webp/nikita-chiot-pomsky-f4-noir-blanc-photo-1-20261016.webp",
            "pomsky-noir-blanc-nikita/webp/nikita-chiot-pomsky-f4-noir-blanc-photo-2-20261016.webp",
            "pomsky-noir-blanc-nikita/webp/nikita-chiot-pomsky-f4-noir-blanc-photo-3-20261016.webp",
            "pomsky-noir-blanc-nikita/webp/nikita-chiot-pomsky-f4-noir-blanc-photo-4-20261016.webp"
        ], "jpeg", "Nikita, femelle Pomsky F4 miniature noire et blanche aux yeux bleus, assise chez Royal POMSKY", "contain"),
        linkTo: formUrls.shadowCharm
    },
    {
        name: "ASTON",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Toy",
        ruler: "Pelage fluffy",
        weight: "3 kg adulte",
        parents: "Parents : CHARM & DOLLY",
        updatedAt: "2026-10-17",
        readyDate: "Réservé",
        age: "Né le 5 septembre 2026",
        birthDate: "2026-09-05",
        description:
            "Aston est un mâle Pomsky F4 né le 5 septembre 2026, issu de Charm et Dolly. Robe noire et blanche, format Toy-micro et lignées prestigieuses américaines. Ses yeux sont encore en cours de développement.",
        highlights: [
            "Mâle",
            "Noir et blanc",
            "Pelage fluffy",
            "Yeux bleus",
            "Lignée américaine",
            "Taille Toy"
        ],
        health: defaultHealth,
        pedigree: "Fédération Française du Pomsky",
        images: puppyImages("ASTON", [
            "pomsky-noir-blanc-aston/webp/aston-chiot-pomsky-f4-noir-blanc-photo-1-20261016.webp",
            "pomsky-noir-blanc-aston/webp/aston-chiot-pomsky-f4-noir-blanc-photo-2-20261016.webp",
            "pomsky-noir-blanc-aston/webp/aston-chiot-pomsky-f4-noir-blanc-photo-3-20261016.webp"
        ], "jpeg", "Aston, chiot Pomsky Toy F4 noir et blanc aux yeux bleus, assis chez Royal POMSKY", "contain"),
        linkTo: formUrls.charmDolly
    },

    {
        name: "VEGAS",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Toy",
        ruler: "Pelage fluffy",
        weight: "4 kg adulte",
        parents: "Parents : CHARM & DOLLY",
        updatedAt: "2026-10-08",
        readyDate: "Réservé",
        age: "Né le 5 septembre 2026",
        birthDate: "2026-09-05",
        description:
            "Vegas est un mâle Pomsky Toy-micro F4 né le 5 septembre 2026, issu de Charm et Dolly. Il arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Mâle",
            "Noir et blanc",
            "Pelage fluffy",
            "Yeux bleus",
            "Lignée américaine",
            "Taille Toy"
        ],
        health: defaultHealth,
        pedigree: "Fédération Française du Pomsky",
        images: puppyImages("VEGAS", [
            "pomsky-noir-blanc-vegas/webp/vegas-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-1-20261008.webp",
            "pomsky-noir-blanc-vegas/webp/vegas-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-2-20261008.webp",
            "pomsky-noir-blanc-vegas/webp/vegas-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-3-20261008.webp"
        ], "jpeg", "Vegas, chiot Pomsky Toy F4 noir et blanc aux yeux bleus, assis chez Royal POMSKY", "contain"),
        linkTo: formUrls.charmDolly
    },
    {
        name: "NOX",
        isReserved: true,
        coat: "Pomsky F4 (ADN Poméranian / Husky)",
        color: "Noir et blanc",
        sexe: "Mâle",
        size: "Toy",
        ruler: "Pelage fluffy",
        weight: "3 kg",
        parents: "Parents : CHARM & DOLLY",
        updatedAt: "2026-10-16",
        readyDate: "Réservé",
        age: "Né le 5 septembre 2026",
        birthDate: "2026-09-05",
        description:
            "Nox est un mâle Pomsky Toy-micro F4 né le 5 septembre 2026, issu de Charm et Dolly. Il arbore une robe noire et blanche rehaussée d'un masque fleur de lys, signature d'une prestigieuse lignée américaine.",
        highlights: [
            "Mâle",
            "Noir et blanc",
            "Pelage fluffy",
            "Yeux bleus",
            "Lignée américaine",
            "Taille Toy"
        ],
        health: defaultHealth,
        pedigree: "Fédération Française du Pomsky",
        images: puppyImages("NOX", [
            "pomsky-noir-blanc-nox/webp/nox-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-1-20261008.webp",
            "pomsky-noir-blanc-nox/webp/nox-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-2-20261008.webp",
            "pomsky-noir-blanc-nox/webp/nox-chiot-pomsky-f4-noir-blanc-yeux-bleus-photo-3-20261008.webp"
        ], "jpeg", "Nox, chiot Pomsky Toy F4 noir et blanc aux yeux bleus, assis chez Royal POMSKY", "contain"),
        linkTo: formUrls.charmDolly
    }
];

function getLitterBirthDateForPuppy(puppy: Puppy) {
    return (
        puppy.birthDate ?? litterCertifications.find(
            (certification) => certification.parentLabel === puppy.parents
        )?.litterBirthDate ?? "9999-12-31"
    );
}

export function getPuppyHighlights(puppy: Puppy) {
    const dna = puppy.parentDnaTests ? `Tests ADN des parents : ${puppy.parentDnaTests}` : "Test ADN Embark";
    if (!puppy.coat.startsWith("Pomsky")) return puppy.parentDnaTests ? [dna] : [];
    return ["Pédigrée FFP", dna, "Parents purs Pomsky"];
}

export const puppies: Puppy[] = puppiesUnsorted.map((puppy) => ({
    ...puppy,
    highlights: [...new Set([...puppy.highlights, ...getPuppyHighlights(puppy)])],
})).sort((a, b) => {
    const featuredOrder = ["BELLA", "ATLAS"];
    const priority = (puppy: Puppy) => {
        const index = featuredOrder.indexOf(puppy.name);
        return index === -1 ? featuredOrder.length : index;
    };
    return priority(a) - priority(b)
        || getLitterBirthDateForPuppy(a).localeCompare(getLitterBirthDateForPuppy(b));
});

export function getPuppyBreedLabel(puppy: Puppy): string {
    return puppy.coat.split("(")[0].trim().toUpperCase();
}

export function getPuppyBreed(puppy: Puppy): string {
    return puppy.coat.startsWith("Pomsky") ? "Pomsky" : "Spitz nain Poméranien";
}
