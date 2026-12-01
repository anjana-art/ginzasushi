import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MapPin, Phone, Truck, Utensils } from "lucide-react";
import { QuickAddButton } from "@/components/menu/QuickAddButton";
import { SITE } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

const deliveryPlatforms = [
  {
    label: "Pedir na Glovo",
    href: "https://glovoapp.com/pt/pt/lisboa/stores/sushi-ginza-lis",
  },
  {
    label: "Pedir no Uber Eats",
    href: "https://www.ubereats.com/pt/store/sushi-ginza/aUA1cPxVWcuBwgFxzPFpgw",
  },
  {
    label: "Pedir no Bolt Food",
    href: "https://new-food.bolt.eu/en/386-lisbon/restaurant/5662895-sushi-ginza",
  },
];

export default async function HomePage() {
  const novidadeCat = await prisma.category.findUnique({
    where: { slug: "novidade" },
  });

  const featured = novidadeCat
    ? await prisma.menuItem.findMany({
        where: { isActive: true, categoryId: novidadeCat.id },
        take: 6,
        include: {
          category: true,
          options: {
            where: { isActive: true },
            select: { id: true },
          },
        },
        orderBy: { createdAt: "desc" },
      })
    : [];

  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
      slug: {
        notIn: ["special-rolls", "special-roll", "bento", "ramen", "novidade","Poke Bowl"],
      },
    },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div lang="pt-PT" className="bg-white text-ginza-black">
      {/* Hero */}
      <section className="border-b border-ginza-gold/30">
        <div className="container-ginza grid items-center gap-8 py-8 sm:py-12 md:grid-cols-2 lg:gap-14 lg:py-20">
          <div className="min-w-0">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Sushi fresco e de{" "}
              <span className="text-[#8a5e20]">qualidade</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-ginza-grey sm:text-lg">
              Visite o Ginza Sushi &amp; Bar em Lisboa, encomende por telefone
              para recolha ou peça sushi ao domicílio.
            </p>

            <p className="mt-5 max-w-lg rounded-r-lg border-l-4 border-[#d47777] bg-[#fff1f0] px-4 py-3 text-sm leading-relaxed text-[#711f25] sm:text-base">
              <strong>10% de desconto</strong> para estudantes e em pedidos de
              takeaway ou para recolha.
            </p>

            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <a
                href={`tel:${SITE.phone}`}
                className="btn-primary min-h-11 justify-center text-center"
              >
                <Phone size={16} aria-hidden="true" />
                Encomendar por telefone
              </a>

              <Link
                href="/menu"
                className="btn-secondary min-h-11 justify-center text-center"
              >
                Ver menu
              </Link>

              <a
                href="#entrega"
                className="btn-secondary min-h-11 justify-center text-center"
              >
                <Truck size={16} aria-hidden="true" />
                Pedir ao domicílio
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-ginza-gold/40 bg-ginza-cream md:aspect-square">
            <Image
              src="/Menu/combinado/background_ginza.jpeg"
              alt="Combinado de sushi fresco do Ginza"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Informações práticas */}
      <section className="border-b border-ginza-gold/20 bg-ginza-cream">
        <div className="container-ginza grid gap-5 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <Utensils
              size={21}
              className="mt-0.5 shrink-0 text-[#8a5e20]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">No restaurante</p>
              <p className="mt-1 text-ginza-grey">
                8–10 lugares no interior · 8–10 na esplanada
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone
              size={21}
              className="mt-0.5 shrink-0 text-[#8a5e20]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Takeaway e recolha</p>
              <p className="mt-1 text-ginza-grey">Encomendas por telefone</p>
            </div>
          </div>

          <a href="#entrega" className="group flex items-start gap-3">
            <Truck
              size={21}
              className="mt-0.5 shrink-0 text-[#8a5e20]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold group-hover:underline">
                Entrega ao domicílio
              </p>
              <p className="mt-1 text-ginza-grey">Glovo · Uber Eats · Bolt Food</p>
            </div>
          </a>

          <div className="flex items-start gap-3">
            <MapPin
              size={21}
              className="mt-0.5 shrink-0 text-[#8a5e20]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Local de recolha</p>
              <p className="mt-1 text-ginza-grey">
                Rua Luciano Cordeiro 23B, 1150-212 Lisboa
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plataformas de entrega */}
      <section
        id="entrega"
        aria-labelledby="entrega-titulo"
        className="container-ginza scroll-mt-24 pt-8 sm:pt-12"
      >
        <div className="rounded-xl border border-[#f0d0cd] bg-[#fff1f0] p-5 sm:p-7 lg:flex lg:items-center lg:justify-between lg:gap-6">
          <h2
            id="entrega-titulo"
            className="flex items-center gap-3 font-serif text-2xl font-bold"
          >
            <Truck
              size={22}
              className="shrink-0 text-[#8b3038]"
              aria-hidden="true"
            />
            Entrega ao domicílio
          </h2>

          <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap lg:mt-0">
            {deliveryPlatforms.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="btn-secondary min-h-11 justify-center bg-white text-center"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="container-ginza py-10 sm:py-16">
        <div className="mb-6 text-center sm:mb-10">
          <h2 className="section-title">Menu por categoria</h2>
          <div className="gold-divider mx-auto mt-4 w-24" />
          <p className="section-subtitle mt-4">
            Dos nigiris clássicos às especialidades do chef
          </p>
        </div>

        <details className="group rounded-lg border border-ginza-grey-light bg-white md:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-serif">
            <span>Escolher uma categoria</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-[#8a5e20] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="flex flex-col border-t border-ginza-grey-light">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/menu?category=${cat.slug}`}
                className="border-b border-ginza-grey-light px-4 py-3 last:border-0 hover:bg-ginza-cream"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </details>

        <div className="hidden flex-wrap justify-center gap-4 md:flex">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.slug}`}
              className="min-w-[140px] flex-1 rounded-lg border border-ginza-grey-light bg-white p-5 text-center font-serif text-lg transition-colors hover:border-ginza-gold hover:text-[#8a5e20]"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Sugestões do chef */}
      {featured.length > 0 && (
        <section className="border-y border-ginza-gold/20 bg-ginza-cream py-10 sm:py-16">
          <div className="container-ginza">
            <div className="mb-6 text-center sm:mb-10">
              <h2 className="section-title">Sugestões do chef</h2>
              <div className="gold-divider mx-auto mt-4 w-24" />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {featured.map((item) => (
                <article
                  key={item.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-ginza-grey-light bg-white transition-colors hover:border-ginza-gold"
                >
                  <Link
                    href={`/menu/${item.slug}`}
                    className="group flex flex-1 flex-col"
                  >
                    <div className="relative aspect-square overflow-hidden bg-white md:aspect-[4/3]">
                      {item.images[0] ? (
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          sizes="(max-width: 1023px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex items-center justify-center text-4xl"
                          aria-hidden="true"
                        >
                          🍣
                        </div>
                      )}
                    </div>

                    <div className="px-3 pb-2 pt-3 sm:px-5 sm:pt-5">
                      <p className="mb-1 line-clamp-1 text-[10px] font-medium uppercase tracking-wide text-[#8a5e20]">
                        {item.category.name}
                      </p>
                      <h3 className="line-clamp-2 font-serif text-base font-bold leading-snug group-hover:text-[#8a5e20] sm:text-xl">
                        {item.name}
                      </h3>
                      <p className="mt-2 hidden text-sm leading-relaxed text-ginza-grey sm:line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </Link>

                  <div className="mx-3 flex flex-col gap-2 border-t border-ginza-grey-light pb-3 pt-2 sm:mx-5 sm:pb-5 lg:flex-row lg:items-center lg:justify-between">
                    <p className="font-serif text-sm font-bold sm:text-lg">
                      {formatPrice(item.price)}
                    </p>
                    <QuickAddButton
                      menuItemId={item.id}
                      name={item.name}
                      price={Number(item.price)}
                      image={item.images[0]}
                      hasOptions={item.options.length > 0}
                      slug={item.slug}
                    />
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link href="/menu" className="btn-primary min-h-11 justify-center">
                Ver menu completo
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Encomendar */}
      <section className="container-ginza py-10 sm:py-16">
        <div className="rounded-xl border border-ginza-gold/40 bg-ginza-black px-5 py-8 text-center text-white sm:px-10 sm:py-12">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">
            Apetece-lhe sushi?{" "}
            <span className="text-ginza-gold">Encomende já.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            Ligue para encomendar e recolha o seu pedido na Rua Luciano Cordeiro
            23B, 1150-212 Lisboa.
          </p>

          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ginza-gold bg-ginza-gold px-5 py-3 font-semibold text-ginza-black"
            >
              <Phone size={16} aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>

            <Link
              href="/menu"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/60 px-5 py-3 font-semibold hover:border-ginza-gold hover:text-ginza-gold"
            >
              Ver menu
            </Link>

            <a
              href="#entrega"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/60 px-5 py-3 font-semibold hover:border-ginza-gold hover:text-ginza-gold"
            >
              Pedir ao domicílio
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}