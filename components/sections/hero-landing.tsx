import Link from "next/link";
import Image from "next/image";

import { env } from "@/env.mjs";
import { siteConfig } from "@/config/site";
import { cn, nFormatter } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";

export default async function HeroLanding() {
  return (
    <section className="space-y-6 py-12 sm:py-20 lg:py-20">
      <div className="container flex max-w-5xl flex-col items-center gap-5 text-center">
        <Link
          href="https://twitter.com/miickasmt" // Keep or remove
          className={cn(
            buttonVariants({ variant: "outline", size: "sm", rounded: "full" }),
            "px-4",
          )}
          target="_blank"
        >
          <span className="mr-3">🚀</span>
          <span className="hidden md:flex">Introducing&nbsp;</span> YoutubePlanner V2
        </Link>

        <h1 className="text-balance font-urban text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-[66px]">
          Plan, Create, and Grow with{" "}
          <span className="text-gradient_indigo-purple font-extrabold">
            AI Power
          </span>
        </h1>

        <p
          className="max-w-2xl text-balance leading-normal text-muted-foreground sm:text-xl sm:leading-8"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          The all-in-one workspace for YouTubers. Generate scripts with AI, visualize ideas with mind maps, and manage your content pipeline in one place.
        </p>

        <div
          className="flex justify-center space-x-2 md:space-x-4"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ size: "lg", rounded: "full" }),
              "gap-2",
            )}
          >
            <span>Start Creating</span>
            <Icons.arrowRight className="size-4" />
          </Link>
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({
                variant: "outline",
                size: "lg",
                rounded: "full",
              }),
              "px-5",
            )}
          >
            <Icons.gitHub className="mr-2 size-4" />
            <p>
              <span className="hidden sm:inline-block">View on</span> GitHub
            </p>
          </Link>
        </div>

        <div className="mt-10 relative w-full max-w-5xl">
          <Image
            src="/_static/illustrations/hero.png"
            alt="YoutubePlanner Dashboard"
            width={1200}
            height={600}
            priority
            className="rounded-xl border border-border shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
