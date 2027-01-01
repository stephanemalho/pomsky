import PhotoZoom from "@/components/client/PhotoZoom";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
    ArrowLeft,
    BadgeCheck,
    Banknote,
    Calendar,
    FileText,
    Heart,
    MapPin,
    Mars,
    PawPrint,
    ShieldCheck,
    Venus,
    Weight,
} from "lucide-react";

import BreedingRecordModal from "@/components/client/puppies/BreedingRecordModal";
import { PuppyPicture } from "@/components/puppy-picture";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buildOpenGraph, buildTwitter, siteConfig } from "@/lib/seo-config";
import { generateBreadcrumbSchema } from "@/lib/schema-generators";
import { getPuppyParentProfiles } from "../puppy-parents";
import { getPuppyBreed, litterCertifications, puppies, type LitterCertification, type Puppy } from "../puppies";
import { PuppyBreedBadge } from "../puppy-breed-badge";
import {
    buildPuppyProductStructuredData,
    formatPuppyPrice,
    getPuppyAvifImageSrc,
    getPuppyDisplayImageSrc,
    getPuppyJpegImageSrc,
    getPuppyPngImageSrc,
    getPuppyLastModified,
    getPuppySeoDescription,
    getPuppySlug,
    getPuppySourceImageSrc,
    getPuppyStatus,
    getPuppyStatusLabel,
    getPuppyUrl,
} from "../puppy-seo";

type PuppyPageProps = {
    params: Promise<{ slug: string }>;
};

function findPuppyBySlug(slug: string) {
    return puppies.find((puppy) => getPuppySlug(puppy.name) === slug);
}

function getPuppyPriceLabel(puppy: Puppy) {
    if (typeof puppy.price === "number") {
        return formatPuppyPrice(puppy.price, puppy.priceCurrency ?? "EUR");
    }

    return puppy.priceLabel && !/^prix à définir$/i.test(puppy.priceLabel.trim())
        ? puppy.priceLabel
        : null;
}

function getAdjacentPuppies(puppy: Puppy) {
    const visiblePuppies = puppies.filter((item) => !item.isAdopted);
    const currentIndex = visiblePuppies.findIndex((item) => getPuppySlug(item.name) === getPuppySlug(puppy.name));

    if (currentIndex === -1 || visiblePuppies.length <= 1) {
        return { previousPuppy: undefined, nextPuppy: undefined };
    }

    return {
        previousPuppy: visiblePuppies[(currentIndex - 1 + visiblePuppies.length) % visiblePuppies.length],
        nextPuppy: visiblePuppies[(currentIndex + 1) % visiblePuppies.length],
    };
}

function getLitterCertificationForPuppy(puppy: Puppy) {
    return litterCertifications.find((certification) =>
        certification.parentLabel === puppy.parents && certification.puppyNames.includes(puppy.name)
    );
}

function formatCertificationBirthDate(certification: LitterCertification) {
    return new Intl.DateTimeFormat("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(`${certification.litterBirthDate}T12:00:00+01:00`));
}

export function generateStaticParams() {
    return puppies.map((puppy) => ({
        slug: getPuppySlug(puppy.name),
    }));
}

export async function generateMetadata({ params }: PuppyPageProps): Promise<Metadata> {
    const { slug } = await params;
    const puppy = findPuppyBySlug(slug);

    if (!puppy) {
        return {};
    }

    const firstPuppyImage = puppy.images[0];
    const firstImage = firstPuppyImage
        ? getPuppySourceImageSrc(firstPuppyImage)
        : "/pages/puppies/pomsky-f4-inuk-1.webp";
    const firstAvifImage = firstPuppyImage ? getPuppyAvifImageSrc(firstPuppyImage) : undefined;
    const firstJpegImage = firstPuppyImage ? getPuppyJpegImageSrc(firstPuppyImage) : undefined;
    const firstPngImage = firstPuppyImage ? getPuppyPngImageSrc(firstPuppyImage) : undefined;
    const description = getPuppySeoDescription(puppy);
    const title = `${puppy.name}, chiot ${getPuppyBreed(puppy)} ${puppy.color} ${getPuppyStatusLabel(puppy).toLowerCase()}`;
    const url = `${siteConfig.siteUrl}${getPuppyUrl(puppy)}`;

    return {
        title,
        description,
        keywords: [
            `chiot ${getPuppyBreed(puppy)} ${puppy.name}`,
            `${getPuppyBreed(puppy)} ${puppy.color}`,
            `chiot ${getPuppyBreed(puppy)} ${puppy.sexe.toLowerCase()}`,
            `chiot ${getPuppyBreed(puppy)} ${getPuppyStatusLabel(puppy).toLowerCase()}`,
            `élevage ${getPuppyBreed(puppy)} France`,
        ],
        openGraph: buildOpenGraph({
            title,
            description,
            url,
            images: [
                ...(firstPngImage ? [{
                    url: `${siteConfig.siteUrl}${firstPngImage}`,
                    alt: firstPuppyImage?.alt ?? `${puppy.name}, chiot ${getPuppyBreed(puppy)} ${puppy.color} de l'élevage Royal POMSKY`,
                    type: "image/png",
                }] : []),
                ...(firstJpegImage ? [{
                    url: `${siteConfig.siteUrl}${firstJpegImage}`,
                    alt: firstPuppyImage?.alt ?? `${puppy.name}, chiot ${getPuppyBreed(puppy)} ${puppy.color} de l'élevage Royal POMSKY`,
                    type: "image/jpeg",
                }] : []),
                {
                    url: `${siteConfig.siteUrl}${firstImage}`,
                    alt: firstPuppyImage?.alt ?? `${puppy.name}, chiot ${getPuppyBreed(puppy)} ${puppy.color} de l'élevage Royal POMSKY`,
                    type: "image/webp",
                },
                ...(firstAvifImage ? [{
                    url: `${siteConfig.siteUrl}${firstAvifImage}`,
                    alt: firstPuppyImage?.alt ?? `${puppy.name}, chiot ${getPuppyBreed(puppy)} ${puppy.color} de l'élevage Royal POMSKY`,
                    type: "image/avif",
                }] : []),
            ],
        }),
        twitter: buildTwitter({
            title,
            description,
            images: [
                ...(firstPngImage ? [`${siteConfig.siteUrl}${firstPngImage}`] : []),
                ...(firstJpegImage ? [`${siteConfig.siteUrl}${firstJpegImage}`] : []),
                `${siteConfig.siteUrl}${firstImage}`,
                ...(firstAvifImage ? [`${siteConfig.siteUrl}${firstAvifImage}`] : []),
            ],
        }),
        alternates: {
            canonical: url,
        },
        other: {
            "article:modified_time": getPuppyLastModified(puppy) ?? "",
        },
    };
}

export default async function PuppyDetailPage({ params }: PuppyPageProps) {
    const { slug } = await params;
    const puppy = findPuppyBySlug(slug);

    if (!puppy) {
        notFound();
    }

    const status = getPuppyStatus(puppy);
    const statusLabel = getPuppyStatusLabel(puppy);
    const isAvailable = status === "available";
    const SexIcon = puppy.sexe.toLowerCase().includes("femelle") ? Venus : Mars;
    const sexActionClass = puppy.sexe.toLowerCase().includes("femelle")
        ? "bg-pink-600 text-white hover:bg-pink-700 focus-visible:outline-pink-600"
        : "bg-male-600 text-white hover:bg-male-700 focus-visible:outline-male-600";
    const priceLabel = getPuppyPriceLabel(puppy);
    const parentProfiles = getPuppyParentProfiles(puppy.parents);
    const litterCertification = getLitterCertificationForPuppy(puppy);
    const { previousPuppy, nextPuppy } = getAdjacentPuppies(puppy);
    const lastModified = getPuppyLastModified(puppy);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Accueil", url: "/" },
        { name: "Nos chiots", url: siteConfig.pages.puppies },
        { name: puppy.name, url: getPuppyUrl(puppy) },
    ], getPuppyUrl(puppy));
    const productStructuredData = buildPuppyProductStructuredData(puppy);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productStructuredData) }}
            />

            <main className="py-16">
                <div className="container mx-auto my-12 space-y-12">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/chiots-disponibles"
                            className="inline-flex items-center gap-2 rounded-md border border-primary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            Retour aux chiots disponibles
                        </Link>
                        <nav aria-label="Fil d'Ariane" className="text-sm text-muted-foreground">
                            <Link href="/chiots-disponibles" className="hover:text-primary">
                                Chiots disponibles
                            </Link>
                            <span className="px-2" aria-hidden="true">/</span>
                            <span>{puppy.name}</span>
                        </nav>
                    </div>

                    <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                        <div className="grid gap-3 sm:grid-cols-2">
                            {puppy.images.map((image, index) => (
                                <figure
                                    key={image.src}
                                    className={`relative overflow-hidden rounded-2xl border border-primary/10 bg-muted/40 ${
                                        index === 0 ? "aspect-4/5 sm:col-span-2 lg:aspect-16/11" : "aspect-4/3"
                                    }`}
                                >
                                    <PuppyPicture
                                        image={image}
                                        fill
                                        priority={index === 0}
                                        sizes={index === 0
                                            ? "(min-width: 1024px) 52vw, 100vw"
                                            : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                                        className="object-contain p-2"
                                    />
                                    <PhotoZoom src={image.sourceSrc ?? image.src} alt={image.alt} compact={index === 0} />
                                </figure>
                            ))}
                            {puppy.video ? (
                                <figure className="overflow-hidden rounded-2xl border border-primary/10 bg-muted/40 sm:col-span-2">
                                    <p className="px-4 py-3 text-center text-sm font-semibold text-primary">
                                        Cliquez sur ▶ pour lire la vidéo de {puppy.name}
                                    </p>
                                    <video
                                        controls
                                        playsInline
                                        preload="none"
                                        poster={puppy.video.poster}
                                        aria-label={`Vidéo de ${puppy.name}`}
                                        className="aspect-4/5 w-full bg-black object-contain"
                                    >
                                        <source src={puppy.video.src} type="video/mp4" />
                                        Votre navigateur ne permet pas de lire cette vidéo.
                                    </video>
                                    <figcaption className="p-3 text-center text-sm text-muted-foreground">
                                        {puppy.name} en vidéo
                                    </figcaption>
                                </figure>
                            ) : null}
                        </div>

                        <article className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-2">
                                    <PuppyBreedBadge puppy={puppy} />
                                    <Badge variant="outline">{puppy.color}</Badge>
                                    <Badge className={isAvailable ? sexActionClass : "bg-green-700 text-white hover:bg-green-700"}>
                                        {statusLabel}
                                    </Badge>
                                </div>

                                <div>
                                    <h1 className="text-3xl font-bold md:text-4xl">
                                        <span className={puppy.sexe.toLowerCase().includes("femelle") ? "text-pink-600 dark:text-pink-400" : "text-male-600 dark:text-male-300"}>{puppy.name}</span>, chiot {getPuppyBreed(puppy)} {puppy.color.toLowerCase()}
                                    </h1>
                                    <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                                        {puppy.description}
                                    </p>
                                </div>
                            </div>

                            <Card className="border-primary/10 bg-muted/25">
                                <CardContent className="p-0">
                                    <dl className="divide-y divide-primary/10 text-sm">
                                        {[
                                            { icon: SexIcon, iconColor: puppy.sexe.toLowerCase().includes("femelle") ? "text-pink-600 dark:text-pink-400" : "text-male-600 dark:text-male-300", label: "Sexe", value: puppy.sexe },
                                            { icon: Heart, iconColor: "text-rose-600 dark:text-rose-400", label: "Parents", value: puppy.parents.replace("Parents : ", "") },
                                            { icon: FileText, iconColor: "text-indigo-600 dark:text-indigo-400", label: "Pédigrée", value: puppy.pedigree ?? (getPuppyBreed(puppy) === "Pomsky" ? "Fédération Française du Pomsky" : "Non LOF") },
                                            { icon: Calendar, iconColor: "text-amber-600 dark:text-amber-400", label: "Disponibilité", value: puppy.readyDate },
                                            { icon: PawPrint, iconColor: "text-violet-600 dark:text-violet-400", label: "Naissance", value: puppy.age },
                                            ...(puppy.departureDate ? [{ icon: Calendar, iconColor: "text-amber-600 dark:text-amber-400", label: "Départ", value: puppy.departureDate }] : []),
                                            { icon: Weight, iconColor: "text-teal-600 dark:text-teal-400", label: "Poids estimé", value: puppy.weight },
                                            { icon: BadgeCheck, iconColor: "text-blue-600 dark:text-blue-400", label: "Format", value: puppy.size },
                                            { icon: ShieldCheck, iconColor: "text-emerald-600 dark:text-emerald-400", label: "Pelage", value: puppy.ruler },
                                            ...(priceLabel ? [{
                                                icon: Banknote,
                                                iconColor: "text-green-600 dark:text-green-400",
                                                label: "Prix",
                                                value: puppy.isReserved ? <s>{priceLabel}</s> : priceLabel,
                                            }] : []),
                                            { icon: MapPin, iconColor: "text-orange-600 dark:text-orange-400", label: "Remise", value: "Retrait à l'élevage uniquement, sauf cas particulier pour les pays étrangers. Nous accompagnons les adoptants si besoin pour préserver les meilleures conditions du chiot." },
                                        ].map((item) => {
                                            const Icon = item.icon;

                                            return (
                                                <div key={item.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr] sm:items-center">
                                                    <dt className="flex items-center gap-2 font-semibold text-muted-foreground">
                                                        <Icon className={`h-4 w-4 ${item.iconColor}`} aria-hidden="true" />
                                                        {item.label}
                                                    </dt>
                                                    <dd className="font-medium text-foreground sm:text-right">{item.value}</dd>
                                                </div>
                                            );
                                        })}
                                    </dl>
                                </CardContent>
                            </Card>

                            {litterCertification ? (
                                <section className="space-y-3 rounded-2xl border border-primary/10 bg-background p-5">
                                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/75">
                                        Fiche administrative
                                    </h2>
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <p className="font-semibold">{litterCertification.certificationIdentification}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Portée née le {formatCertificationBirthDate(litterCertification)}
                                            </p>
                                        </div>
                                        <BreedingRecordModal
                                            imageSrc={getPuppyDisplayImageSrc(litterCertification.imageSrc)}
                                            title={litterCertification.name}
                                            description={litterCertification.description}
                                        />
                                    </div>
                                </section>
                            ) : null}

                            {parentProfiles.length > 0 ? (
                                <section className="space-y-4 rounded-2xl border border-primary/10 bg-background p-5">
                                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/75">
                                        Ses parents
                                    </h2>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {parentProfiles.map((parent) => {
                                            const ParentIcon = parent.role === "Mère" ? Venus : Mars;
                                            const iconClassName = parent.role === "Mère" ? "text-rose-500" : "text-male-600 dark:text-male-300";

                                            return (
                                                <Link
                                                    key={`${puppy.name}-${parent.role}-${parent.name}`}
                                                    href={parent.href}
                                                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-primary/12 bg-background/72 p-3 transition hover:border-primary/30 hover:bg-primary/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                    aria-label={`Voir les reproducteurs, dont ${parent.name}, ${parent.role.toLowerCase()} de ${puppy.name}`}
                                                >
                                                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-primary/15 bg-muted shadow-sm">
                                                        {parent.image ? (
                                                            <Image
                                                                src={parent.image}
                                                                alt={`${parent.name}, ${parent.role.toLowerCase()} de ${puppy.name}`}
                                                                fill
                                                                className="object-cover"
                                                                sizes="64px"
                                                            />
                                                        ) : (
                                                            <span className="flex h-full w-full items-center justify-center text-lg font-semibold text-primary" aria-hidden="true">{parent.name.charAt(0)}</span>
                                                        )}
                                                    </span>
                                                    <span className="min-w-0">
                                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                                                            <ParentIcon className={`h-4 w-4 ${iconClassName}`} aria-hidden="true" />
                                                            {parent.role}
                                                        </span>
                                                        <span className="block truncate text-lg font-bold text-foreground">
                                                            {parent.name}
                                                        </span>
                                                        <span className="block truncate text-xs text-muted-foreground">
                                                            {parent.description}
                                                        </span>
                                                    </span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </section>
                            ) : null}

                            <section className="space-y-3">
                                <h2 className="flex items-center gap-2 text-lg font-semibold">
                                    <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                    Suivi du chiot
                                </h2>
                                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                                    {(puppy.health ?? []).map((healthItem) => (
                                        <li key={healthItem}>{healthItem}</li>
                                    ))}
                                    <li>Accompagnement des familles avant le départ et après l'arrivée du chiot.</li>
                                </ul>
                            </section>

                            <div className="flex flex-wrap gap-2">
                                {puppy.highlights.map((item) => (
                                    <Badge key={item} variant="secondary">
                                        {item}
                                    </Badge>
                                ))}
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                {isAvailable ? (
                                    <a
                                        href={puppy.linkTo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`inline-flex items-center justify-center rounded-md px-5 py-3 font-semibold shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${sexActionClass}`}
                                    >
                                        Demander l'adoption de {puppy.name}
                                    </a>
                                ) : (
                                    <span className="inline-flex cursor-not-allowed items-center justify-center rounded-md border border-green-700 bg-green-50 px-5 py-3 font-semibold text-green-800">
                                        {puppy.name} est {statusLabel.toLowerCase()}
                                    </span>
                                )}
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center rounded-md border border-primary px-5 py-3 font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    Poser une question à l'élevage
                                </Link>
                            </div>
                            {lastModified ? (
                                <p className="text-right text-xs text-muted-foreground">
                                    Fiche mise à jour le {new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(lastModified))}
                                </p>
                            ) : null}
                        </article>
                    </section>

                    {(previousPuppy || nextPuppy) ? (
                        <section className="space-y-5 rounded-2xl border border-primary/10 bg-muted/25 p-5 md:p-6">
                            <div className="space-y-2 text-center">
                                <h2 className="text-xl font-bold md:text-2xl">Voir les autres chiots de l'élevage</h2>
                                <p className="text-sm text-muted-foreground">
                                    Continuez la visite des fiches pour comparer les profils, les parents et les disponibilités.
                                </p>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                {previousPuppy ? (
                                    <PuppyNavigationCard label="Chiot précédent" puppy={previousPuppy} />
                                ) : null}

                                {nextPuppy ? (
                                    <PuppyNavigationCard label="Chiot suivant" puppy={nextPuppy} alignRight />
                                ) : null}
                            </div>
                        </section>
                    ) : null}
                </div>
            </main>
        </>
    );
}

function PuppyNavigationCard({
    label,
    puppy,
    alignRight = false,
}: {
    label: string;
    puppy: Puppy;
    alignRight?: boolean;
}) {
    const firstImage = puppy.images[0];

    return (
        <Link
            href={getPuppyUrl(puppy)}
            className={`group flex items-center gap-4 rounded-2xl border border-primary/10 bg-background p-4 transition hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${alignRight ? "md:justify-end" : ""}`}
        >
            {!alignRight ? (
                <PuppyNavigationImage puppy={puppy} image={firstImage} />
            ) : null}
            <span className={`min-w-0 ${alignRight ? "md:text-right" : ""}`}>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {label}
                </span>
                <span className={`block truncate text-lg font-bold ${puppy.sexe.toLowerCase().includes("femelle") ? "text-pink-600 dark:text-pink-400" : "text-male-600 dark:text-male-300"}`}>
                    {puppy.name}
                </span>
                <span className="block text-sm text-muted-foreground">
                    {puppy.sexe} {puppy.color.toLowerCase()} - {getPuppyStatusLabel(puppy)}
                </span>
            </span>
            {alignRight ? (
                <PuppyNavigationImage puppy={puppy} image={firstImage} />
            ) : null}
        </Link>
    );
}

function PuppyNavigationImage({
    puppy,
    image,
}: {
    puppy: Puppy;
    image?: Puppy["images"][number];
}) {
    return (
        <span className="relative h-18 w-18 shrink-0 overflow-hidden rounded-full border-2 border-primary/10 bg-muted">
            {image ? (
                <PuppyPicture
                    image={image}
                    fill
                    className="object-cover"
                    sizes="72px"
                />
            ) : (
                <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-muted-foreground">
                    {puppy.name.slice(0, 2)}
                </span>
            )}
        </span>
    );
}
