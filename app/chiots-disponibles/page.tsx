import { Fragment } from "react";
import PhotoZoom from "@/components/client/PhotoZoom";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
    BadgeCheck,
    Banknote,
    Calendar,
    Dog,
    FileText,
    Heart,
    Mars,
    Sprout,
    Venus,
    Weight,
} from "lucide-react";

import { FAQSection } from "@/components/faq";
import { PuppyPicture } from "@/components/puppy-picture";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { faqNosChiots } from "@/lib/faq-data";
import { convertFAQsToSchema } from "@/lib/faq-utils";
import { pageContent } from "@/lib/page-content";
import {
    buildOpenGraph,
    buildTwitter,
    pageMetadata,
    returnLastmod,
    siteConfig,
    sitemapPages,
} from "@/lib/seo-config";
import {
    generateBreadcrumbSchema,
    generateFAQSchema,
    generateLitterCertificationsSchema,
    generatePuppyCatalogSchema,
    generateStructuredDataGraph,
    generateWebPageSchema,
} from "@/lib/schema-generators";
import { bambouChouchouDepartureDate, getPuppyBreed, getPuppyHighlights, litterCertifications, puppies, type Puppy } from "./puppies";
import { PuppyBreedBadge } from "./puppy-breed-badge";
import { getPuppyParentProfiles } from "./puppy-parents";
import {
    buildPuppyItemListStructuredData,
    formatPuppyPrice,
    getPuppyAvifImageSrc,
    getPuppyJpegImageSrc,
    getPuppyPngImageSrc,
    getPuppySourceImageSrc,
    getPuppyStatus,
    getPuppyStatusLabel,
    getPuppyUrl,
} from "./puppy-seo";

const upcomingLitters = [
    {
        title: "Charm & Willow",
        breed: "POMSKY TOY",
        date: "Naissance prévue vers la mi-janvier 2027",
        parents: [
            { name: "Charm", role: "Père", image: "/pages/reproducteurs/charm-de-face.webp", anchor: "charm" },
            { name: "Willow (Pomsky)", role: "Mère", image: "/WILLOW-pomsky-toy-f2.webp", anchor: "willow" },
        ],
    },
    {
        title: "Chouchou & Akasha",
        breed: "POMSKY",
        date: "Naissance prévue en février 2027",
        parents: [
            { name: "Chouchou", role: "Père", image: "/pages/reproducteurs/apache-pomsky-toy-micro-f5-2.webp", anchor: "apache" },
            { name: "Akasha", role: "Mère", image: "/pages/reproducteurs/akasha-pomsky-toy-f4-1.webp", anchor: "akasha" },
        ],
    },
    {
        title: "Izzy & Balto",
        breed: "POMSKY",
        date: "Naissance prévue en février 2027",
        square: true,
        parents: [
            { name: "Izzy", role: "Mère", image: "/pages/reproducteurs/izzy-pomsky-toy-micro-f4-plus-2.webp", anchor: "izzy" },
            { name: "Balto", role: "Père", image: "/pages/reproducteurs/balto-pomsky-f4-plus.webp", anchor: "balto" },
        ],
    },
];

const puppiesOgImage = "/pages/puppies/pomsky-f4-inuk-1-6semaine.jpeg";
const puppiesOgImageWebp = "/pages/puppies/pomsky-f4-inuk-1-6semaine.webp";
const puppiesOgImageAvif = "/pages/puppies/pomsky-f4-inuk-1-6semaine.avif";

export const metadata: Metadata = {
    title: pageMetadata.puppies.title,
    description: pageMetadata.puppies.description,
    keywords: pageMetadata.puppies.keywords,
    openGraph: buildOpenGraph({
        title: pageMetadata.puppies.title,
        description: pageMetadata.puppies.description,
        url: `${siteConfig.siteUrl}/chiots-disponibles`,
        images: [
            {
                url: `${siteConfig.siteUrl}${puppiesOgImage}`,
                alt: "Chiot Pomsky disponible chez Royal Pomsky",
                width: siteConfig.ogImageWidth,
                height: siteConfig.ogImageHeight,
                type: "image/jpeg",
            },
            {
                url: `${siteConfig.siteUrl}${puppiesOgImageWebp}`,
                alt: "Chiot Pomsky disponible chez Royal Pomsky",
                width: siteConfig.ogImageWidth,
                height: siteConfig.ogImageHeight,
                type: "image/webp",
            },
            {
                url: `${siteConfig.siteUrl}${puppiesOgImageAvif}`,
                alt: "Chiot Pomsky disponible chez Royal Pomsky",
                width: siteConfig.ogImageWidth,
                height: siteConfig.ogImageHeight,
                type: "image/avif",
            },
        ],
    }),
    twitter: buildTwitter({
        title: pageMetadata.puppies.title,
        description: pageMetadata.puppies.description,
        images: [
            `${siteConfig.siteUrl}${puppiesOgImage}`,
            `${siteConfig.siteUrl}${puppiesOgImageWebp}`,
            `${siteConfig.siteUrl}${puppiesOgImageAvif}`,
        ],
    }),
    alternates: {
        canonical: `${siteConfig.siteUrl}/chiots-disponibles`,
    },
};

function getLitterCertificationForPuppy(puppy: Puppy) {
    return litterCertifications.find((certification) =>
        certification.parentLabel === puppy.parents && certification.puppyNames.includes(puppy.name)
    );
}

function getCertificationIdsForPuppy(puppy: Puppy) {
    const certification = getLitterCertificationForPuppy(puppy);

    return certification ? [certification.id] : undefined;
}

function getPuppyPriceLabel(puppy: Puppy) {
    if (typeof puppy.price === "number") {
        return formatPuppyPrice(puppy.price, puppy.priceCurrency ?? "EUR");
    }

    return puppy.priceLabel && !/^prix à définir$/i.test(puppy.priceLabel.trim())
        ? puppy.priceLabel
        : null;
}

export default function NosChiotsPage() {
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Accueil", url: "/" },
        { name: "Nos chiots", url: siteConfig.pages.puppies },
    ], siteConfig.pages.puppies);
    const faqSchema = generateFAQSchema(convertFAQsToSchema(faqNosChiots), siteConfig.pages.puppies);
    const pageLastModValue = sitemapPages.find((page) => page.url === siteConfig.pages.puppies)?.lastmod;
    const visiblePuppies = puppies
        .filter((puppy) => !puppy.isAdopted)
        .sort((a, b) =>
            Number(Boolean(a.isReserved)) - Number(Boolean(b.isReserved))
            || Number(getPuppyBreed(b) === "Pomsky") - Number(getPuppyBreed(a) === "Pomsky")
        );
    const availablePuppies = visiblePuppies.filter((puppy) => !puppy.isReserved);
    const puppyListSchema = buildPuppyItemListStructuredData(visiblePuppies);
    const puppyCatalogSchema = generatePuppyCatalogSchema(
        visiblePuppies.map((puppy) => ({
            ...puppy,
            images: puppy.images.flatMap((image) => {
                const pngImage = getPuppyPngImageSrc(image);
                const jpegImage = getPuppyJpegImageSrc(image);
                const avifImage = getPuppyAvifImageSrc(image);

                return [
                    ...(pngImage ? [pngImage] : []),
                    ...(jpegImage ? [jpegImage] : []),
                    getPuppySourceImageSrc(image),
                    ...(avifImage ? [avifImage] : []),
                ];
            }),
            status: getPuppyStatus(puppy),
            statusLabel: getPuppyStatusLabel(puppy),
            parents: getPuppyParentProfiles(puppy.parents).map((parent) => `${parent.role} : ${parent.name}`).join(" ; ") || puppy.parents,
            url: getPuppyUrl(puppy),
            interestFormUrl: puppy.linkTo,
            certificationIds: getCertificationIdsForPuppy(puppy),
        }))
    );
    const litterCertificationsSchema = generateLitterCertificationsSchema(litterCertifications);
    const webPageSchema = generateWebPageSchema({
        name: pageMetadata.puppies.title,
        description: pageMetadata.puppies.description,
        url: siteConfig.pages.puppies,
        dateModified: pageLastModValue,
        about: ["Chiots Pomsky disponibles", "Adoption Pomsky", "Élevage Pomsky"],
    });
    const structuredDataSchema = generateStructuredDataGraph([
        breadcrumbSchema,
        faqSchema,
        puppyListSchema,
        puppyCatalogSchema,
        litterCertificationsSchema,
        webPageSchema,
    ]);
    const lastMod = returnLastmod(siteConfig.pages.puppies);
    const availablePuppiesTitle = availablePuppies.length > 0
        ? `${availablePuppies.length} chiot${availablePuppies.length > 1 ? "s" : ""} disponible${availablePuppies.length > 1 ? "s" : ""} à l'adoption`
        : "Aucun chiot disponible actuellement";

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataSchema) }}
            />

            <main className="pb-16">
                <div className="container mx-auto my-12">
                    <section className="mb-12 space-y-4 text-center">
                        <h1 className="text-xl font-bold md:text-3xl">{pageContent.puppies.h1}</h1>
                        <p className="mx-auto max-w-3xl text-md text-muted-foreground">
                            {pageContent.puppies.descriptionSecondary}
                        </p>
                        <p className="mx-auto max-w-3xl text-md text-muted-foreground">
                            Chaque chiot dispose maintenant d'une fiche dédiée avec ses photos, ses parents, son statut, ses informations administratives et son lien de réservation.
                        </p>
                    </section>

                    <section className="my-12 rounded-3xl border border-primary/10 bg-muted/20 p-4 shadow-sm md:p-8">
                        <div className="mb-8 max-w-3xl space-y-3">
                            <Badge variant="secondary" className="w-fit">
                                Chiots disponibles
                            </Badge>
                            <h2 className="text-2xl font-bold md:text-3xl">{availablePuppiesTitle}</h2>
                            <p className="text-muted-foreground">
                                Retrouvez ici tous les chiots actuellement présentés par l'élevage. Les chiots réservés restent affichés pour suivre les portées, mais seuls les chiots encore ouverts à la réservation sont comptabilisés comme disponibles.
                            </p>
                        </div>

                        <div className="grid gap-5">
                            {visiblePuppies.map((puppy, index) => {
                                const status = getPuppyStatus(puppy);
                                const isReserved = status === "reserved";
                                const statusLabel = getPuppyStatusLabel(puppy);
                                const puppyUrl = getPuppyUrl(puppy);
                                const firstImage = puppy.images[0];
                                const SexIcon = puppy.sexe.toLowerCase().includes("femelle") ? Venus : Mars;
                                const sexActionClass = puppy.sexe.toLowerCase().includes("femelle")
                                    ? "bg-pink-600 text-white hover:bg-pink-700 focus-visible:outline-pink-600"
                                    : "bg-male-600 text-white hover:bg-male-700 focus-visible:outline-male-600";
                                const priceLabel = getPuppyPriceLabel(puppy);
                                const priceTextClass = isReserved ? "text-muted-foreground line-through" : "text-primary";
                                const certification = getLitterCertificationForPuppy(puppy);
                                const eyeHighlight = puppy.highlights.find((highlight) => highlight.toLowerCase().startsWith("yeux"));
                                const parentProfiles = getPuppyParentProfiles(puppy.parents);

                                return (
                                    <Fragment key={puppy.name}>
                                    <Card
                                        className={`relative overflow-hidden bg-background ${isReserved ? "border-2 border-green-600 ring-2 ring-green-600/20 ring-offset-2 ring-offset-background" : ""}`}
                                    >
                                        <CardContent className="p-0">
                                            <div className="grid md:grid-cols-[220px_1fr_auto] md:items-stretch">
                                                <div className="relative">
                                                <Link
                                                    href={puppyUrl}
                                                    className="relative block h-96 w-full overflow-hidden bg-muted transition-opacity hover:opacity-90 sm:h-120 md:h-full md:min-h-full"
                                                    aria-label={`Voir plus de photos de ${puppy.name}`}
                                                >
                                                    {firstImage ? (
                                                        <PuppyPicture
                                                            image={firstImage}
                                                            fill
                                                            className="object-cover"
                                                            sizes="(min-width: 768px) 220px, 100vw"
                                                            priority={index === 0}
                                                        />
                                                    ) : null}
                                                    <span className="absolute bottom-3 right-3 z-10 rounded-full bg-background/95 px-3 py-2 text-xs font-semibold text-foreground shadow-md ring-1 ring-primary/20 backdrop-blur-sm">
                                                        Voir plus de photos
                                                    </span>
                                                </Link>
                                                {firstImage ? <PhotoZoom src={firstImage.sourceSrc ?? firstImage.src} alt={firstImage.alt} compact /> : null}
                                                </div>

                                                <div className="min-w-0 space-y-2 p-4 text-left md:space-y-3 md:p-6">
                                                    <div className="space-y-1">
                                                        <PuppyBreedBadge puppy={puppy} />
                                                        <h2 className={`text-xl font-bold md:text-2xl ${puppy.sexe.toLowerCase().includes("femelle") ? "text-pink-600 dark:text-pink-400" : "text-male-600 dark:text-male-300"}`}>{puppy.name}</h2>
                                                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground md:line-clamp-none md:text-base">
                                                            {puppy.description}
                                                        </p>
                                                    </div>

                                                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                                                        <Badge variant="secondary">
                                                            <SexIcon className={`mr-1 h-4 w-4 ${puppy.sexe.toLowerCase().includes("femelle") ? "text-pink-600 dark:text-pink-400" : "text-male-600 dark:text-male-300"}`} aria-hidden="true" />
                                                            {puppy.sexe}
                                                        </Badge>
                                                        <Badge variant="outline">{puppy.color}</Badge>
                                                        {eyeHighlight ? (
                                                            <Badge variant="outline">{eyeHighlight}</Badge>
                                                        ) : null}
                                                        <Badge variant="secondary">{puppy.parents.replace("Parents : ", "")}</Badge>
                                                        <Badge variant="outline">{puppy.size}</Badge>
                                                        {getPuppyHighlights(puppy).map((label) => (
                                                            <Badge key={label} variant="outline">{label}</Badge>
                                                        ))}
                                                        {certification ? (
                                                            <Badge variant="secondary">
                                                                <FileText className="mr-1 h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                                                                Fiche portée
                                                            </Badge>
                                                        ) : null}
                                                        {isReserved ? (
                                                            <Badge className="bg-green-700 text-white hover:bg-green-700">{statusLabel}</Badge>
                                                        ) : (
                                                            <Badge className={sexActionClass}>Disponible</Badge>
                                                        )}
                                                        {priceLabel ? (
                                                            <Badge variant="outline" className={priceTextClass}>
                                                                <Banknote className="mr-1 h-4 w-4 text-green-600 dark:text-green-400" aria-hidden="true" />
                                                                {priceLabel}
                                                            </Badge>
                                                        ) : null}
                                                    </div>

                                                    {parentProfiles.length > 0 ? (
                                                        <div className="grid gap-2 pt-1 sm:grid-cols-2">
                                                            {parentProfiles.map((parent) => {
                                                                const ParentIcon = parent.role === "Mère" ? Venus : Mars;
                                                                const iconClassName = parent.role === "Mère" ? "text-rose-500" : "text-male-600 dark:text-male-300";

                                                                return (
                                                                    <Link
                                                                        key={`${puppy.name}-${parent.role}-${parent.name}`}
                                                                        href={parent.href}
                                                                        className="group/parent flex min-w-0 items-center gap-2 rounded-lg border border-primary/10 bg-muted/25 p-2 transition hover:border-primary/25 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                                        aria-label={`Voir ${parent.name}, ${parent.role.toLowerCase()} de ${puppy.name}`}
                                                                    >
                                                                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-primary/10 bg-background">
                                                                            {parent.image ? (
                                                                                <Image
                                                                                    src={parent.image}
                                                                                    alt={`${parent.name}, ${parent.role.toLowerCase()} de ${puppy.name}`}
                                                                                    fill
                                                                                    className="object-cover"
                                                                                    sizes="44px"
                                                                                />
                                                                            ) : (
                                                                                <span className="flex h-full w-full items-center justify-center text-lg font-semibold text-primary" aria-hidden="true">{parent.name.charAt(0)}</span>
                                                                            )}
                                                                        </span>
                                                                        <span className="min-w-0">
                                                                            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                                                                                <ParentIcon className={`h-3.5 w-3.5 ${iconClassName}`} aria-hidden="true" />
                                                                                {parent.role}
                                                                            </span>
                                                                            <span className="block truncate text-sm font-semibold text-foreground group-hover/parent:text-primary">
                                                                                {parent.name}
                                                                            </span>
                                                                        </span>
                                                                    </Link>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : null}
                                                </div>

                                                <div className="flex flex-col justify-center gap-2 border-t border-primary/10 p-4 pt-3 md:min-w-60 md:border-t-0 md:p-6 md:pl-0">
                                                    <Link
                                                        href={puppyUrl}
                                                        className={`inline-flex items-center justify-center rounded-md border px-4 py-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${puppy.sexe.toLowerCase().includes("femelle") ? "border-pink-300 bg-pink-50 text-pink-700 hover:bg-pink-100 focus-visible:outline-pink-600 dark:border-pink-700 dark:bg-pink-950/40 dark:text-pink-300 dark:hover:bg-pink-900/50" : "border-male-300 bg-male-50 text-male-700 hover:bg-male-100 focus-visible:outline-male-600 dark:border-male-700 dark:bg-male-950/40 dark:text-male-300 dark:hover:bg-male-900/50"}`}
                                                    >
                                                        Voir la fiche détaillée
                                                    </Link>
                                                    {isReserved ? (
                                                        <span className="cursor-not-allowed rounded-md border border-green-700 bg-green-50 px-4 py-2 text-center font-medium text-green-800">
                                                            {puppy.name} est {statusLabel.toLowerCase()}
                                                        </span>
                                                    ) : (
                                                        <a
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className={`inline-flex items-center justify-center rounded-md px-4 py-2 font-semibold shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${sexActionClass}`}
                                                            href={puppy.linkTo}
                                                        >
                                                            Demander {puppy.name}
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    </Fragment>
                                );
                            })}
                        </div>
                    </section>

                    <section aria-labelledby="naissances-a-venir" className="mb-12 space-y-6">
                        <h2 id="naissances-a-venir" className="text-2xl font-bold md:text-3xl">Naissances à venir</h2>
                        {upcomingLitters.map((litter) => (
                            <article key={litter.title} className="rounded-3xl border border-primary/20 bg-primary/5 p-4 text-center md:p-8">
                                <Badge variant="outline" className="border-primary text-primary">{litter.breed}</Badge>
                                <h3 className="mt-3 text-xl font-bold md:text-2xl">{litter.title}</h3>
                                <p className="mt-2 font-medium">{litter.date}</p>
                                <div className="relative mx-auto mt-5 grid max-w-4xl grid-cols-2 gap-1">
                                    {litter.parents.map((parent, index) => (
                                        <Link key={parent.anchor} href={`/femelles-reproductrices#${parent.anchor}`} className="group">
                                            <Image src={parent.image} alt="" width={1300} height={868} sizes="(max-width: 960px) 45vw, 448px" className={`w-full object-cover ${litter.square ? "aspect-square" : "aspect-3/2"} ${index === 0 ? "rounded-l-2xl" : "rounded-r-2xl"} ${parent.anchor === "balto" ? "object-top" : ""}`} />
                                            <span className="mt-2 block text-sm group-hover:underline">{parent.role} · {parent.name}</span>
                                        </Link>
                                    ))}
                                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex items-center justify-center">
                                        <Heart className="size-8 rounded-full bg-background fill-primary p-2 text-primary md:size-12 md:p-3" />
                                    </span>
                                </div>
                                <Link href="/contact" className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90">Se renseigner sur cette portée</Link>
                            </article>
                        ))}
                    </section>

                    <section aria-labelledby="portees-annoncees" className="mb-12 space-y-6">
                        <h2 id="portees-annoncees" className="text-2xl font-bold md:text-3xl">Nos portées annoncées</h2>
                        {[
                            {
                                id: "inuk-tempete",
                                breed: "SPITZ NAIN POMÉRANIEN · MARQUAGE HUSKY",
                                title: "Inuk & Tempête",
                                text: "Pearl et son frère Cheppy sont deux Spitz nains Poméraniens à marquage Husky. Cheppy a une robe bleue et blanche. Pearl pourra rejoindre sa famille le 2 février 2027.",
                                date: "2026-11-14",
                                dateLabel: "Naissance le 14 novembre 2026",
                                parents: [
                                    { name: "Inuk", role: "Père", image: "/pages/reproducteurs/inuk-pomeranien-bleu-5.webp", anchor: "inuk" },
                                    { name: "Tempête", role: "Mère", image: "/pages/reproducteurs/tempete-pomeranien-marquage-husky-1.webp", anchor: "tempête-poméranien" },
                                ],
                            },
                            {
                                id: "bambou-apache",
                                breed: "POMSKY F6",
                                title: "Bambou & Apache dit Chouchou",
                                text: `Les quatre chiots Pomsky F6 ont un pelage fluffy. Yumi se distingue par sa robe chocolat et blanche et ses yeux marron clair aux reflets ambrés. Les trois autres ont les yeux bleus. Ambre a une robe chocolat, Anoki et Bella une robe noire et blanche. Bella et Yumi sont déjà réservées. Le départ des chiots est prévu le ${bambouChouchouDepartureDate}.`,
                                date: "2026-12-03",
                                dateLabel: "Naissance le 3 décembre 2026",
                                parents: [
                                    { name: "Bambou", role: "Mère", image: "/pages/reproducteurs/bambou-pomsky-toy-f5-2.webp", anchor: "bambou" },
                                    { name: "Apache dit Chouchou", role: "Père", image: "/pages/reproducteurs/apache-pomsky-toy-micro-f5-2.webp", anchor: "apache" },
                                ],
                            },
                            {
                                id: "apache-legende",
                                breed: "SPITZ NAIN POMÉRANIEN · MARQUAGE HUSKY",
                                title: "Apache & Légende",
                                text: "Nous annonçons une portée de Poméraniens à marquage Husky, issue de notre femelle Spitz Apache et de Légende, avec une naissance attendue à partir du 20 novembre 2026. Radiographie à réaliser : le nombre de chiots attendus reste à confirmer.",
                                date: "2026-11-20",
                                dateLabel: "Naissance attendue à partir du 20 novembre 2026",
                                parents: [
                                    { name: "Apache · femelle Spitz", role: "Mère", image: "/pages/reproducteurs/apache-pomeranien-marquage-husky-1.webp", anchor: "apache-poméranien" },
                                    { name: "Légende", role: "Père", image: "/pages/reproducteurs/legende-pomeranien-marquage-husky-7.webp", anchor: "legende" },
                                ],
                            },
                        ].map((litter) => (
                            <article key={litter.id} className="rounded-3xl border border-primary/20 bg-primary/5 p-6 md:p-8">
                                <Badge variant="outline" className="whitespace-normal border-primary text-primary">{litter.breed}</Badge>
                                <h3 className="mt-4 text-xl font-bold md:text-2xl">{litter.title}</h3>
                                <p className="mt-3 text-muted-foreground">{litter.text}</p>
                                <p className="mt-3 flex items-center gap-2 text-sm font-medium"><Calendar className="h-4 w-4" aria-hidden="true" />{litter.date ? <time dateTime={litter.date}>{litter.dateLabel}</time> : <span>{litter.dateLabel}</span>}</p>
                                <div className="mt-5 flex flex-wrap gap-6">
                                    {litter.parents.map((parent) => (
                                        <Link key={parent.name} href={`/femelles-reproductrices#${parent.anchor}`} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-primary/10" aria-label={`Voir ${parent.name}, ${parent.role.toLowerCase()} de la portée`}>
                                            <Image src={parent.image} alt={parent.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-primary/20" />
                                            <span><span className="block text-xs text-muted-foreground">{parent.role}</span><span className="font-semibold">{parent.name}</span></span>
                                        </Link>
                                    ))}
                                </div>
                                <Link href="/contact" className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90">Se renseigner sur cette portée</Link>
                            </article>
                        ))}
                        <article className="rounded-3xl border border-primary/20 bg-primary/5 p-6 md:p-8">
                            <h3 className="text-xl font-bold md:text-2xl">Naissance de Spitz nains poméraniens à marquage Husky</h3>
                            <figure className="mt-4 max-w-md">
                                <Image
                                    src="/pages/puppies/naissance-spitz-pomeranien-husky-20261123.webp"
                                    alt="Des chiots Spitz nains poméraniens nouveau-nés tètent leur mère"
                                    width={1050}
                                    height={1400}
                                    sizes="(max-width: 540px) 85vw, 448px"
                                    className="h-auto w-full rounded-2xl"
                                />
                                <figcaption className="mt-3 font-medium">6 chiots nés, bientôt présentés.</figcaption>
                            </figure>
                        </article>
                    </section>

                    <section className="relative mx-auto mb-12 overflow-hidden rounded-4xl border border-primary/12 bg-[radial-gradient(circle_at_top_right,rgba(196,86,55,0.12),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,240,236,0.86))] p-6 text-center shadow-sm dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(39,19,16,0.98),rgba(64,30,25,0.94),rgba(28,13,11,0.98))] dark:shadow-[0_18px_60px_rgba(0,0,0,0.42)] md:p-10">
                        <Badge className="border-0 bg-primary text-primary-foreground hover:bg-primary">
                            Adoption accompagnée
                        </Badge>
                        <div className="relative mx-auto my-10 h-1 w-24 rounded-full bg-primary" aria-hidden="true" />
                        <h2 className="text-xl font-semibold leading-tight md:text-3xl">
                            Un processus d&apos;adoption transparent et accompagné
                        </h2>
                        <p className="mx-auto max-w-3xl text-muted-foreground">
                            Chaque adoption chez Royal POMSKY s&apos;inscrit dans un parcours réfléchi : échanges préalables avec les familles, conseils personnalisés, transparence sur les lignées et accompagnement avant et après l&apos;arrivée du chiot.
                        </p>
                        <div className="mt-12 grid gap-3 md:grid-cols-3">
                            {[
                                { icon: Heart, iconColor: "text-rose-600 dark:text-rose-400", label: "Accompagnement", value: "Avant et après l'arrivée" },
                                { icon: Dog, iconColor: "text-sky-600 dark:text-sky-400", label: "Retrait", value: "Uniquement à l'élevage" },
                                { icon: Sprout, iconColor: "text-lime-600 dark:text-lime-400", label: "Zone", value: "France et Suisse" },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.label} className="rounded-2xl border border-primary/10 bg-background/72 p-4 text-left shadow-sm backdrop-blur dark:border-primary/18 dark:bg-white/6">
                                        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                            <Icon className={`h-4 w-4 ${item.iconColor}`} aria-hidden="true" />
                                            {item.label}
                                        </p>
                                        <p className="mt-2 text-sm font-semibold text-foreground md:text-base">
                                            {item.value}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <section className="mb-12 grid gap-6 md:grid-cols-3">
                        {[
                            { icon: Calendar, iconColor: "text-amber-600 dark:text-amber-400", label: "Départ", value: "Selon l'âge, le suivi vétérinaire et la maturité du chiot." },
                            { icon: Weight, iconColor: "text-teal-600 dark:text-teal-400", label: "Gabarit", value: "Estimation suivie au fil de la croissance, surtout sur les formats Toy et Miniature." },
                            { icon: BadgeCheck, iconColor: "text-blue-600 dark:text-blue-400", label: "Suivi", value: "Informations administratives, santé et évolution regroupées sur chaque fiche." },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <Card key={item.label} className="bg-muted/30">
                                    <CardContent className="space-y-3 p-6">
                                        <Icon className={`h-6 w-6 ${item.iconColor}`} aria-hidden="true" />
                                        <h2 className="text-lg font-semibold">{item.label}</h2>
                                        <p className="text-sm text-muted-foreground">{item.value}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </section>

                    <FAQSection
                        title="FAQ adoption et vie avec un Pomsky"
                        description="Le caractère, l'éducation, la cohabitation et les besoins quotidiens des Pomsky."
                        items={faqNosChiots}
                    />
                    <div className="mt-6 text-right text-xs text-muted-foreground">
                        Dernière mise à jour : {lastMod}
                    </div>
                </div>
            </main>
        </>
    );
}
