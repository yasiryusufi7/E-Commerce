import HeroBanner from "@/components/HeroBanner";
import React from "react";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { products } from "@/utils/data";
import Feature from "@/components/Feature";
import { SlidersHorizontal, X } from "lucide-react";

const categories = ["All products", "Women", "Men", "Accessories"];

const Shop = () => {
  const [categoryActive, setCategoryActive] = React.useState("All products");
  const [priceRange, setPriceRange] = React.useState([0, 100]);
  const [sortBy, setSortBy] = React.useState("Featured");
  const [showFilters, setShowFilters] = React.useState(false);

  const handleReset = () => {
    setCategoryActive("All products");
    setPriceRange([0, 100]);
    setSortBy("Featured");
  };

  const filterBtn = (active) =>
    `block w-full text-left px-4 py-2 font-medium cursor-pointer rounded-lg transition-all duration-300 ${
      active
        ? "bg-wine-700 text-white"
        : "text-plum-700 hover:bg-wine-100 hover:text-wine-700"
    }`;

  let filteredProducts = products.filter((product) => {
    const categoryMatch =
      categoryActive === "All products"
        ? true
        : product.category.toLowerCase() === categoryActive.toLowerCase();

    const priceMatch =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return categoryMatch && priceMatch;
  });

  if (sortBy === "LW") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "HL") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "AZ") {
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  const filterPanel = (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-cream-300 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-serif text-xl font-bold text-wine-900">Filter</h1>
        <button
          onClick={() => setShowFilters(false)}
          aria-label="Close filters"
          className="lg:hidden p-1.5 rounded-full hover:bg-wine-100 cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* categories */}
      <div className="space-y-1.5">
        <span className="block font-semibold text-wine-900 mb-2">Category</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryActive(cat)}
            className={filterBtn(categoryActive === cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* price range */}
      <div className="mt-8 flex flex-col gap-4">
        <span className="font-semibold text-wine-900">
          Price Range: <span className="text-wine-600">${priceRange[0]}</span> -{" "}
          <span className="text-wine-600">${priceRange[1]}</span>
        </span>

        <Slider
          value={priceRange}
          onValueChange={(value) => setPriceRange(value)}
          min={0}
          max={100}
          step={1}
        />
      </div>

      {/* reset button */}
      <button
        onClick={handleReset}
        className="mt-8 w-full bg-wine-100 border border-wine-200 text-wine-700 px-4 py-2.5 rounded-lg hover:bg-wine-700 hover:text-white transition-all duration-300 cursor-pointer font-medium"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="bg-cream-50/60 min-h-screen">
      <HeroBanner
        title="Our Collection"
        description="Shop our collection of authentic national dresses and cultural attire that blend tradition with modern elegance."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex gap-6 lg:gap-8">
          {/* SIDEBAR — desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">{filterPanel}</div>
          </aside>

          {/* MAIN */}
          <div className="flex-1 min-w-0">
            {/* top bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {/* mobile filter button */}
                <button
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-wine-700 text-white text-sm font-medium hover:bg-wine-600 transition-colors cursor-pointer"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
                <span className="text-sm sm:text-base text-plum-700">
                  Showing{" "}
                  <span className="font-semibold text-wine-900">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-wine-900 text-sm">
                  Sort By:
                </span>
                <Select onValueChange={(value) => setSortBy(value)}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Featured" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Featured">Featured</SelectItem>
                    <SelectItem value="LW">Price: Low to High</SelectItem>
                    <SelectItem value="HL">Price: High to Low</SelectItem>
                    <SelectItem value="AZ">Name: A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* products */}
            <div className="pt-8">
              {filteredProducts.length > 0 ? (
                <Feature products={filteredProducts} />
              ) : (
                <div className="py-24 text-center">
                  <h2 className="font-serif text-2xl font-bold text-wine-900">
                    No products found
                  </h2>
                  <p className="text-plum-500 mt-2">
                    Try adjusting your filters.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-6 px-6 py-2.5 rounded-lg bg-wine-700 text-white text-sm font-medium hover:bg-wine-600 transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {showFilters && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto p-5">
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
