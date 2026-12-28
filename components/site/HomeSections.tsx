import Image from "next/image";
import { PhotoCredit, GuideMedia } from "@/components/demo/GuideMedia";
import { affiliates, alternateSeller, hasAffiliate, type AffiliateKey } from "@/lib/affiliates";
import type { DemoGuide } from "@/lib/demo-guides";
import { cityTiles, guideCount, latest, products } from "@/lib/home-guides";
import { photos } from "@/lib/photos";

const h2 = "font-sign text-center text-4xl sm:text-5xl";
const live = products.filter((product) => hasAffiliate(affiliates[product.link]));

function Outbound({ link, className, children }: { link: AffiliateKey; className: string; children: React.ReactNode }) {
  return (
    <a href={affiliates[link]} className={className} target="_blank" rel="sponsored nofollow noopener">
      {children}
    </a>
  );
}

function Photo({ image, sizes }: { image: keyof typeof photos; sizes: string }) {
  return <Image src={photos[image].src} alt={photos[image].alt} fill sizes={sizes} className="object-cover" />;
}

function Credit({ image }: { image: keyof typeof photos }) {
  return (
    <p className="mt-1 text-xs leading-4 text-muted">
      Photo:{" "}
      <a href={photos[image].href} className="underline underline-offset-2 hover:text-foreground" rel="noreferrer">
        {photos[image].credit}
      </a>
    </p>
  );
}

/** What can be booked for a night out: the same partner links as in the guides, each beside its guide. */
export function HomeProducts() {
  return (
    <section id="book" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className={h2}>Book a night out</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-muted sm:text-base">
        Shows, fights, cruises and rides. The buttons are{" "}
        <a href="/affiliate-disclosure/" className="underline underline-offset-2 hover:text-foreground">
          affiliate links
        </a>
        ; the seller’s page confirms price and availability.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {live.filter((product) => product.image).map((product) => {
          const other = alternateSeller[product.link];
          return (
            <article key={product.title} className="flex flex-col">
              <div className="relative h-36 overflow-hidden bg-card sm:h-44">
                <Photo image={product.image!} sizes="(max-width: 1024px) 50vw, 25vw" />
                <span className="sign sign-cream font-sign absolute bottom-3 left-3 px-2 py-0.5 text-sm">{product.city}</span>
              </div>
              <Credit image={product.image!} />
              <h3 className="mt-2 text-base font-semibold leading-snug sm:text-lg">{product.title}</h3>
              <p className="mt-1 text-sm leading-5 text-muted">{product.text}</p>
              <p className="mt-auto pt-3">
                <Outbound link={product.link} className="sign sign-yellow font-sign inline-block px-3 py-1.5 text-base">
                  See on {product.seller}
                </Outbound>
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                <a href={product.guide} className="underline underline-offset-2 hover:text-foreground">
                  Read the guide
                </a>
                {other ? (
                  <>
                    {" · "}
                    <a href={other.href} className="underline underline-offset-2 hover:text-foreground" target="_blank" rel="sponsored nofollow noopener">
                      {other.seller}
                    </a>
                  </>
                ) : null}
              </p>
            </article>
          );
        })}
      </div>
      <ul className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {live.filter((product) => !product.image).map((product) => (
          <li key={product.title} className="flex items-baseline justify-between gap-3 border-b border-line py-3 text-sm">
            <a href={product.guide} className="font-semibold hover:text-accent">
              {product.title}
              {product.city === "Thailand" ? null : <span className="font-normal text-muted"> {product.city}</span>}
            </a>
            <Outbound link={product.link} className="shrink-0 text-accent underline underline-offset-2">
              {product.seller}
            </Outbound>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomeLatest() {
  return (
    <section className="bg-card py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className={h2}>Latest guides</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((guide) => (
            <article key={guide.href}>
              <a href={guide.href} className="group block">
                {/* Low in the frame: the beaches are under a lot of sky. */}
                <GuideMedia guide={guide as DemoGuide} className="h-52 [&_img]:object-[50%_80%]" sizes="(max-width: 640px) 100vw, 33vw" />
                <p className="mt-3 text-sm text-muted">
                  {guide.city} · {guide.category}
                  {guide.updated ? ` · ${guide.updated}` : ""}
                </p>
                <h3 className="mt-1 text-xl font-semibold leading-snug group-hover:text-accent">{guide.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{guide.description}</p>
              </a>
              <PhotoCredit guide={guide as DemoGuide} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Eight places: the guides there, and the hotel search with its where-to-stay guide. */
export function HomeCities() {
  return (
    <section id="hotels" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className={h2}>Places and hotels</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {cityTiles.map((tile) => {
          const count = guideCount(tile.city);
          return (
            <article key={tile.city}>
              <a href={tile.href} className="relative block h-40 overflow-hidden text-white sm:h-48">
                <Photo image={tile.image} sizes="(max-width: 1024px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/10" />
                <div className="relative flex h-full flex-col justify-end p-4">
                  <p className="font-sign text-2xl leading-none sm:text-3xl">{tile.city}</p>
                  <p className="mt-1 text-sm">{count === 1 ? "1 guide" : `${count} guides`}</p>
                </div>
              </a>
              <Credit image={tile.image} />
              <p className="mt-2 text-sm leading-6">
                {hasAffiliate(affiliates[tile.hotel]) ? (
                  <Outbound link={tile.hotel} className="text-accent underline underline-offset-2">
                    Hotels on Agoda
                  </Outbound>
                ) : null}
                {tile.stay !== tile.href ? (
                  <>
                    {" · "}
                    <a href={tile.stay} className="text-muted underline underline-offset-2 hover:text-foreground">
                      Where to stay
                    </a>
                  </>
                ) : null}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
