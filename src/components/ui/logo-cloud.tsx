import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<"div">;

export function LogoCloud({ className, ...props }: LogoCloudProps) {
  return (
    <div
      className={cn(
        "relative grid grid-cols-2 border-x border-white/10 md:grid-cols-4",
        className
      )}
      {...props}
    >
      <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-white/10" />

      <LogoCard
        className="relative border-r border-b border-white/10 bg-white/5"
        logo={{
          src: "https://svgl.app/library/nvidia-wordmark-light.svg",
          alt: "Nvidia",
        }}
      >
        <PlusIcon
          className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-white/20"
          strokeWidth={1}
        />
      </LogoCard>

      <LogoCard
        className="border-b border-white/10 md:border-r"
        logo={{
          src: "https://svgl.app/library/supabase_wordmark_light.svg",
          alt: "Supabase",
        }}
      />

      <LogoCard
        className="relative border-r border-b border-white/10 md:bg-white/5"
        logo={{
          src: "https://svgl.app/library/github_wordmark_light.svg",
          alt: "GitHub",
        }}
      >
        <PlusIcon
          className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-white/20"
          strokeWidth={1}
        />
        <PlusIcon
          className="-bottom-[12.5px] -left-[12.5px] absolute z-10 hidden size-6 text-white/20 md:block"
          strokeWidth={1}
        />
      </LogoCard>

      <LogoCard
        className="relative border-b border-white/10 bg-white/5 md:bg-transparent"
        logo={{
          src: "https://svgl.app/library/openai_wordmark_light.svg",
          alt: "OpenAI",
        }}
      />

      <LogoCard
        className="relative border-r border-b border-white/10 bg-white/5 md:border-b-0 md:bg-transparent"
        logo={{
          src: "https://svgl.app/library/turso-wordmark-light.svg",
          alt: "Turso",
        }}
      />

      <LogoCard
        className="border-b border-white/10 md:border-r md:border-b-0 md:bg-white/5"
        logo={{
          src: "https://svgl.app/library/clerk-wordmark-light.svg",
          alt: "Clerk",
        }}
      />

      <LogoCard
        className="border-r border-white/10"
        logo={{
          src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
          alt: "Claude AI",
        }}
      />

      <LogoCard
        className="bg-white/5"
        logo={{
          src: "https://svgl.app/library/vercel_wordmark.svg",
          alt: "Vercel",
        }}
      />

      <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-white/10" />
    </div>
  );
}

type LogoCardProps = React.ComponentProps<"div"> & {
  logo: Logo;
};

function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center px-4 py-8 md:p-8",
        className
      )}
      {...props}
    >
      <img
        alt={logo.alt}
        className="pointer-events-none h-4 select-none md:h-5 invert brightness-0"
        height={logo.height || "auto"}
        src={logo.src}
        width={logo.width || "auto"}
      />
      {children}
    </div>
  );
}
