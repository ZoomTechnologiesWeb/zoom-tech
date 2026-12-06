import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import { socials, type SocialId } from "@/lib/site";
import { cn } from "@/lib/utils";

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
} satisfies Record<SocialId, typeof FaInstagram>;

const sizes = {
  sm: "h-9 w-9 text-[15px]",
  md: "h-11 w-11 text-[17px]",
} as const;

const variants = {
  light:
    "bg-white/[0.06] text-white/75 ring-1 ring-white/10 hover:bg-brand-600 hover:text-white hover:ring-brand-500",
  plain: "text-slate-500 hover:text-brand-600",
} as const;

export function SocialLinks({
  variant = "light",
  size = "sm",
  className,
  itemClassName,
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {socials.map((social) => {
        const BrandIcon = socialIcons[social.id];
        const icon = (
          <BrandIcon className="h-[1em] w-[1em]" aria-hidden="true" />
        );

        if (!social.href) {
          return (
            <span
              key={social.id}
              title={`${social.label} link coming soon`}
              className={cn(
                "inline-flex items-center justify-center rounded-lg opacity-45",
                sizes[size],
                variants[variant],
                itemClassName,
              )}
            >
              {icon}
              <span className="sr-only">
                {social.label} profile link coming soon
              </span>
            </span>
          );
        }

        return (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`ZOOM TECHNOLOGIES on ${social.label}`}
            className={cn(
              "inline-flex items-center justify-center rounded-lg transition duration-300 ease-out",
              sizes[size],
              variants[variant],
              itemClassName,
            )}
          >
            {icon}
          </a>
        );
      })}
    </div>
  );
}
