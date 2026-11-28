import { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MenuCard } from "@/components/menu/MenuCard";
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse our full menu of fresh nigiri, maki rolls, sashimi, ramen, bento boxes, and more.",
};

const HIDDEN_CATEGORY_SLUGS = [
  "special-rolls",
  "special-roll",
  "bento",
  "ramen",
];

interface MenuPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const categorySlug = params.category;

  // If someone hits a hidden category via URL, bounce them to /menu
  if (categorySlug && HIDDEN_CATEGORY_SLUGS.includes(categorySlug)) {
    redirect("/menu");
  }

  // Filter hidden categories out at the query level
  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
      slug: { notIn: HIDDEN_CATEGORY_SLUGS },
    },
    orderBy: { sortOrder: "asc" },
  });

  const activeCategory = categorySlug
    ? categories.find((c) => c.slug === categorySlug)
    : null;

  const items = await prisma.menuItem.findMany({
    where: {
      isActive: true,
      category: {
        isActive: true,
        slug: { notIn: HIDDEN_CATEGORY_SLUGS },
      },
      ...(activeCategory ? { categoryId: activeCategory.id } : {}),
    },
    include: {
      category: true,
      options: {
        where: { isActive: true },
        select: { id: true },
      },
    },
    orderBy: [{ categoryId: "asc" }, { name: "asc" }],
  });

  const groupedItems = items.reduce((acc, item) => {
    const catName = item.category.name;

    if (!acc[catName]) {
      acc[catName] = [];
    }

    acc[catName].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  return (
    <div className="bg-white min-h-screen">
      {/* ============ HEADER ============ */}
      <section className="border-b border-ginza-gold/30">
        <div className="container-ginza px-4 py-7 md:py-14 text-center">
          <p className="text-ginza-gold uppercase text-[10px] md:text-xs tracking-[0.35em] mb-2 md:mb-3 font-medium">
            Our Menu
          </p>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-ginza-black mb-3 md:mb-4">
            {activeCategory ? activeCategory.name : "Everything We Make"}
          </h1>

          <div className="gold-divider w-16 md:w-24 mx-auto mb-3 md:mb-4" />

          <p className="text-sm md:text-base text-ginza-grey max-w-2xl mx-auto leading-relaxed">
            {activeCategory?.description ||
              "Fresh, handcrafted Japanese dishes prepared to order."}
          </p>
        </div>
      </section>

      {/* ============ FILTERS ============ */}
      <section className="container-ginza px-3 md:px-8 py-5 md:py-10">
        {/* MOBILE CATEGORY DROPDOWN */}
        <div className="md:hidden w-full mb-5">
          <details
            key={categorySlug || "all"}
            className="group border border-ginza-gold/40 bg-white rounded-lg shadow-sm"
          >
            <summary className="flex items-center justify-between px-4 py-3.5 cursor-pointer list-none font-serif font-semibold text-ginza-black bg-ginza-cream/50 rounded-lg [&::-webkit-details-marker]:hidden">
              <span>{activeCategory ? activeCategory.name : "All Categories"}</span>
              <ChevronDown className="w-5 h-5 text-ginza-gold group-open:rotate-180 transition-transform duration-300" />
            </summary>

            <div className="flex flex-col border-t border-ginza-grey-light max-h-[60vh] overflow-y-auto">
              <Link
                href="/menu"
                className={`px-4 py-3 border-b border-ginza-grey-light hover:bg-ginza-cream text-sm transition-colors ${
                  !categorySlug
                    ? "font-bold text-ginza-gold bg-ginza-cream/30"
                    : "text-ginza-black"
                }`}
              >
                All Categories
              </Link>

              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/menu?category=${cat.slug}`}
                  className={`px-4 py-3 border-b border-ginza-grey-light hover:bg-ginza-cream text-sm transition-colors ${
                    categorySlug === cat.slug
                      ? "font-bold text-ginza-gold bg-ginza-cream/30"
                      : "text-ginza-black"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </details>
        </div>

        {/* DESKTOP CATEGORY TABS */}
        <div className="hidden md:block">
          <CategoryTabs categories={categories} activeSlug={categorySlug} />
        </div>

        {/* ============ ITEMS GRID ============ */}
        {items.length > 0 ? (
          <div className="mt-2 md:mt-8">
            <p className="text-center text-xs md:text-sm text-ginza-grey mb-5 md:mb-6">
              {items.length} {items.length === 1 ? "item" : "items"} found
            </p>

            {!activeCategory ? (
              /* GROUPED VIEW */
              <div className="space-y-8 md:space-y-16">
                {Object.entries(groupedItems).map(([catName, catItems]) => (
                  <div key={catName}>
                    <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-ginza-black shrink-0 max-w-full">
                        {catName}
                      </h2>
                      <div className="h-px flex-1 bg-ginza-gold/30" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                      {catItems.map((item) => (
                        <MenuCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* SPECIFIC CATEGORY VIEW */
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <p className="text-5xl md:text-6xl mb-4">🍣</p>
            <p className="font-serif text-xl text-ginza-black mb-2">Nothing here yet</p>
            <p className="text-sm md:text-base text-ginza-grey">
              Try a different category or check back soon.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}