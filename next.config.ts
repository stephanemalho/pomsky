import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
const scriptSrcDirectives = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://va.vercel-scripts.com",
    "https://www.googletagmanager.com",
    "https://www.googleadservices.com",
    "https://www.google.com",
    "https://googleads.g.doubleclick.net"
].join(" ");

const contentSecurityPolicy = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    `script-src ${scriptSrcDirectives}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net",
    "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://*.doubleclick.net"
].join("; ");

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        unoptimized: true,
        qualities: [60, 70, 75, 80],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i.ytimg.com"
            }
        ]
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    {
                        key: "Content-Security-Policy",
                        value: contentSecurityPolicy
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin"
                    },
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff"
                    },
                    {
                        key: "X-Frame-Options",
                        value: "DENY"
                    },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()"
                    },
                    {
                        key: "Strict-Transport-Security",
                        value: "max-age=63072000; includeSubDomains; preload"
                    }
                ]
            }
        ];
    },
    async redirects() {
        return [
            { source: "/chiots-disponibles/luna", destination: "/chiots-disponibles/noxy", permanent: true },
            {
                source: "/chiots-disponibles/aki-blue",
                destination: "/chiots-disponibles/sirius",
                permanent: true
            },
            {
                source: "/pages/puppies/pomsky-male-aki/:path*",
                destination: "/pages/puppies/2026-09/pomsky-male-aki/:path*",
                permanent: true
            },
            {
                source: "/pages/puppies/pomsky-fluffly-sky/:path*",
                destination: "/pages/puppies/2026-09/pomsky-fluffly-sky/:path*",
                permanent: true
            },
            // Chiots réservés retirés du site : redirection vers un chiot
            // disponible de même couleur, sinon vers la page générale.
            {
                source: "/chiots-disponibles/baikal",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/inuit",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/kit",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/koa-blue",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/star",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/bellatrix",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/alaska",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/inuk",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/alou-junior",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/loki",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/arcana",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/sano",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/kiro",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/naya",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/luma",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/aika",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/balto",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/miyu",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/orion",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/sora",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/amarok",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/ambre",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/remus",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/chiots-disponibles/loup",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/author/:path*",
                destination: "/",
                permanent: true
            },
            {
                source: "/actualite",
                destination: "/blog/pomsky",
                permanent: true
            },
            {
                source: "/pourquoi-le-pomsky",
                destination: "/le-pomsky",
                permanent: true
            },
            {
                source: "/quelle-est-la-taille-dun-pomsky",
                destination: "/le-pomsky",
                permanent: true
            },
            {
                source: "/category/pomsky",
                destination: "/le-pomsky",
                permanent: true
            },
            {
                source: "/category/galerie-photos-videos",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/category/blog/page/:path*",
                destination: "/blog/pomsky",
                permanent: true
            },
            {
                source: "/videos-tiktok-royalpomsky",
                destination: "/chiots-disponibles",
                permanent: true
            },
            {
                source: "/blog",
                destination: "/blog/pomsky",
                permanent: true
            },
            {
                source: "/adoption",
                destination: "/adoption/reussir-son-adoption",
                permanent: true
            },
            {
                source: "/le-husky-siberian",
                destination: "/blog/husky/caracteristique/le-husky-siberian",
                permanent: true
            },
            {
                source: "/le-spitz-nain",
                destination: "/blog/spitz/caracteristique/le-spitz-nain",
                permanent: true
            },
            {
                source: "/category/blog",
                destination: "/blog/pomsky",
                permanent: true
            },
            {
                source: "/pomsky-prix-guide-complet-pour-comprendre-le-cout-dadoption-et-dentretien",
                destination:
                    "/blog/pomsky/prix/pomsky-prix-guide-complet-pour-comprendre-le-cout-dadoption-et-dentretien",
                permanent: true
            },
            {
                source: "/quelle-est-lhistoire-du-pomsky-les-origines-du-chien-pomsky",
                destination:
                    "/blog/pomsky/origine/quelle-est-lhistoire-du-pomsky-les-origines-du-chien-pomsky",
                permanent: true
            },
            {
                source: "/le-pomsky-blanc-une-race-de-chien-au-look-irresistible",
                destination:
                    "/blog/pomsky/apparence/le-pomsky-blanc-une-race-de-chien-au-look-irresistible",
                permanent: true
            },
            {
                source: "/pomsky-f1-f2-f3-cest-quoi",
                destination: "/blog/pomsky/genetique/pomsky-f1-f2-f3-cest-quoi",
                permanent: true
            },
            {
                source: "/a-quoi-sert-test-adn-chien",
                destination:
                    "/blog/pomsky/genetique/a-quoi-sert-test-adn-chien",
                permanent: true
            },
            {
                source: "/tout-savoir-sur-le-pomsky-toy-race-caracteristiques-et-conseils",
                destination:
                    "/blog/pomsky/caracteristique/tout-savoir-sur-le-pomsky-toy-race-caracteristiques-et-conseils",
                permanent: true
            },
            {
                source: "/decouvrez-le-pomsky-nain-un-adorable-compagnon-a-quatre-pattes",
                destination:
                    "/blog/pomsky/caracteristique/decouvrez-le-pomsky-nain-un-adorable-compagnon-a-quatre-pattes",
                permanent: true
            },
            {
                source: "/duree-de-vie-du-pomsky-guide-complet-pour-prolonger-la-sante-de-votre-chien",
                destination:
                    "/blog/pomsky/sante/duree-de-vie-du-pomsky-guide-complet-pour-prolonger-la-sante-de-votre-chien",
                permanent: true
            },
            {
                source: "/le-pomsky-adulte-tout-ce-que-vous-devez-savoir-sur-cette-race-unique",
                destination:
                    "/blog/pomsky/caracteristique/le-pomsky-adulte-tout-ce-que-vous-devez-savoir-sur-cette-race-unique",
                permanent: true
            },
            {
                source: "/pomsky-noir-aux-yeux-bleus-decouvrez-ce-magnifique-chien-au-regard-envoutant",
                destination:
                    "/blog/pomsky/apparence/pomsky-noir-aux-yeux-bleus-decouvrez-ce-magnifique-chien-au-regard-envoutant",
                permanent: true
            },
            {
                source: "/pomsky-beige-aux-yeux-bleus-decouverte-de-cette-incroyable-variete-de-chien",
                destination:
                    "/blog/pomsky/apparence/pomsky-beige-aux-yeux-bleus-decouverte-de-cette-incroyable-variete-de-chien",
                permanent: true
            },
            {
                source: "/pomsky-blanc-et-yeux-bleus-immersion-dans-lunivers-de-cette-race-captivante",
                destination:
                    "/blog/pomsky/apparence/pomsky-blanc-et-yeux-bleus-immersion-dans-lunivers-de-cette-race-captivante",
                permanent: true
            },
            {
                source: "/le-chien-pomsky-une-race-hybride-qui-fait-fondre-les-coeurs",
                destination:
                    "/blog/pomsky/caracteristique/le-chien-pomsky-une-race-hybride-qui-fait-fondre-les-coeurs",
                permanent: true
            },
            {
                source: "/le-pomsky-renard-decouvrez-ce-chien-au-look-de-petit-renard",
                destination:
                    "/blog/pomsky/apparence/le-pomsky-renard-decouvrez-ce-chien-au-look-de-petit-renard",
                permanent: true
            },
            {
                source: "/page-facebook",
                destination: "/",
                permanent: true
            },
            {
                source: "/pomsky-a-vendre-comment-choisir-le-bon-eleveur-et-le-chiot-parfait-pour-vous",
                destination:
                    "/blog/pomsky/prix/pomsky-a-vendre-comment-choisir-le-bon-eleveur-et-le-chiot-parfait-pour-vous",
                permanent: true
            },
            {
                source: "/2020",
                destination: "/",
                permanent: true
            },
            {
                source: "/2020/:path*",
                destination: "/",
                permanent: true
            },
            {
                source: "/remerciements",
                destination: "/",
                permanent: true
            }       
        ];
    }
};

export default nextConfig;
