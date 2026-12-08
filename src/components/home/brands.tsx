import Image from "next/image";
import Link from "next/link";
import { Aperture, ArrowRight, Plus, ScanEye, Shield } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { whatsappUrl } from "@/lib/site";

type WordmarkVariant =
  | "essl"
  | "secure-eye"
  | "securus"
  | "trueview"
  | "more";

type BrandItem =
  | {
      name: string;
      kind: "image";
      src: string;
      width: number;
      height: number;
    }
  | {
      name: string;
      kind: "wordmark";
      variant: WordmarkVariant;
    };

const brands: BrandItem[] = [
  {
    name: "CP PLUS",
    kind: "image",
    src: "/images/brands/cp-plus.png",
    width: 2172,
    height: 724,
  },
  {
    name: "Hikvision",
    kind: "image",
    src: "/images/brands/hikvision.png",
    width: 2172,
    height: 724,
  },
  {
    name: "Dahua Technology",
    kind: "image",
    src: "/images/brands/dahua.png",
    width: 2032,
    height: 774,
  },
  { name: "eSSL", kind: "wordmark", variant: "essl" },
  {
    name: "Realtime",
    kind: "image",
    src: "/images/brands/realtime.png",
    width: 1935,
    height: 813,
  },
  { name: "SecureEye", kind: "wordmark", variant: "secure-eye" },
  {
    name: "Hi Focus",
    kind: "image",
    src: "/images/brands/hi-focus.png",
    width: 2172,
    height: 724,
  },
  { name: "Securus", kind: "wordmark", variant: "securus" },
  { name: "Trueview", kind: "wordmark", variant: "trueview" },
  { name: "More leading brands", kind: "wordmark", variant: "more" },
];

function Wordmark({ variant }: { variant: WordmarkVariant }) {
  switch (variant) {
    case "essl":
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="font-display text-[24px] font-black tracking-tight text-navy-900 italic">
            e<span className="text-accent-600">SSL</span>
          </span>
          <span className="mt-1 text-[6px] font-semibold tracking-[0.24em] text-slate-400 uppercase">
            Fortress of Security
          </span>
        </span>
      );
    case "secure-eye":
      return (
        <span className="flex items-center gap-1.5 text-navy-950">
          <ScanEye className="h-5 w-5 text-accent-600" aria-hidden="true" />
          <span className="font-display text-[15px] font-bold tracking-tight">
            SECURE<span className="text-accent-600">EYE</span>
          </span>
        </span>
      );
    case "securus":
      return (
        <span className="flex items-center gap-1.5 text-slate-700">
          <Shield className="h-4.5 w-4.5 text-slate-500" aria-hidden="true" />
          <span className="font-display text-[14px] font-semibold tracking-[0.18em]">
            SECURUS
          </span>
        </span>
      );
    case "trueview":
      return (
        <span className="flex items-center gap-1.5 text-navy-950">
          <Aperture className="h-5 w-5 text-navy-500" aria-hidden="true" />
          <span className="font-display text-[15px] font-bold tracking-tight">
            TRUE<span className="text-navy-500">VIEW</span>
          </span>
        </span>
      );
    default:
      return (
        <span className="flex items-center gap-1 text-[12px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Many more
        </span>
      );
  }
}

function BrandTile({
  brand,
  duplicate,
}: {
  brand: BrandItem;
  duplicate: boolean;
}) {
  return (
    <Link
      href={whatsappUrl(
        `Hi ZOOM TECHNOLOGIES, I'd like to enquire about ${brand.name} products and solutions.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={duplicate ? -1 : undefined}
      aria-label={`Enquire about ${brand.name} products`}
      title={brand.name}
      className="group flex h-[5rem] w-[11.5rem] shrink-0 items-center justify-center rounded-xl bg-white px-5 shadow-[0_12px_28px_-20px_rgba(0,0,0,0.55)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_38px_-20px_rgba(0,0,0,0.6)] sm:h-[5.25rem] sm:w-[12.5rem]"
    >
      {brand.kind === "image" ? (
        <Image
          src={brand.src}
          alt={`${brand.name} — authorized brand at ZOOM TECHNOLOGIES`}
          width={brand.width}
          height={brand.height}
          sizes="200px"
          className="max-h-9 w-auto max-w-[9.8rem] object-contain"
        />
      ) : (
        <Wordmark variant={brand.variant} />
      )}
      <span className="sr-only">Open a WhatsApp enquiry</span>
    </Link>
  );
}

export function Brands() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-mt-28 bg-navy-950 py-16 md:scroll-mt-40 lg:py-20"
    >
      <div className="container-x">
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
            <div>
              <h2
                id="brands-heading"
                className="font-display text-[1.9rem] leading-tight font-bold text-white sm:text-[2.1rem]"
              >
                Authorized Brands
              </h2>
              <p className="mt-3 text-[14.5px] leading-7 text-white/60">
                We are authorized partners for leading security technology
                brands — genuine products, reliable performance.
              </p>
              <Link
                href="/brands"
                className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-accent-300 transition hover:text-white"
              >
                Explore brand partners
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="relative -mx-1 overflow-hidden">
              <div className="logo-marquee logo-marquee-mask">
                <div className="logo-marquee-track flex w-max items-stretch">
                  {[false, true].map((duplicate) => (
                    <div
                      key={String(duplicate)}
                      aria-hidden={duplicate ? "true" : undefined}
                      className="logo-marquee-group flex shrink-0 items-stretch gap-3 pr-3"
                    >
                      {brands.map((brand) => (
                        <BrandTile
                          key={`${brand.name}-${String(duplicate)}`}
                          brand={brand}
                          duplicate={duplicate}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
