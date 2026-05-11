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

const Shop = () => {
  const [categoryActive, setCategoryActive] =
    React.useState("All products");

  const [priceRange, setPriceRange] =
    React.useState([0, 100]);

  const [sortBy, setSortBy] =
    React.useState("Featured");

  // reset filters
  const handleReset = () => {
    setCategoryActive("All products");
    setPriceRange([0, 100]);
    setSortBy("Featured");
  };

  // filter button styles
  const filterBtn = (active) =>
    active
      ? "border text-white px-4 py-2 font-semibold cursor-pointer rounded-md mt-3 bg-red-800 transition-all duration-300"
      : "border px-4 py-2 font-semibold cursor-pointer rounded-md mt-3 hover:bg-red-800 hover:text-white transition-all duration-300";

  // filtered products
  let filteredProducts = products.filter((product) => {
    // category filter
    const categoryMatch =
      categoryActive === "All products"
        ? true
        : product.category === categoryActive;

    // price filter
    const priceMatch =
      product.price >= priceRange[0] &&
      product.price <= priceRange[1];

    return categoryMatch && priceMatch;
  });

  // sorting
  if (sortBy === "LW") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "HL") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "AZ") {
    filteredProducts.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  return (
    <div>
      <HeroBanner
        title="Our Collection"
        description="Shop our collection of authentic national dresses and cultural attire that blend tradition with modern elegance."
      />

      <div className="flex justify-center gap-6 min-h-[70vh]">
        
        {/* LEFT SIDE */}
        <div className="w-[20%]">
          <div className="bg-white sticky top-22 m-10 p-5 rounded-2xl border border-gray-100 shadow-sm">
            
            <h1 className="font-serif text-xl font-bold">
              Filter
            </h1>

            {/* categories */}
            <div className="mt-5">
              <span className="font-semibold">
                Category
              </span>

              <div
                onClick={() =>
                  setCategoryActive("All products")
                }
                className={filterBtn(
                  categoryActive === "All products"
                )}
              >
                All products
              </div>

              <div
                onClick={() =>
                  setCategoryActive("women")
                }
                className={filterBtn(
                  categoryActive === "women"
                )}
              >
                Women's
              </div>

              <div
                onClick={() =>
                  setCategoryActive("men")
                }
                className={filterBtn(
                  categoryActive === "men"
                )}
              >
                Men's
              </div>

              <div
                onClick={() =>
                  setCategoryActive("accessories")
                }
                className={filterBtn(
                  categoryActive === "accessories"
                )}
              >
                Accessories
              </div>
            </div>

            {/* price range */}
            <div className="mt-10 p-2 flex flex-col gap-4">
              <span className="font-semibold">
                Price Range: $
                {priceRange[0]} - ${priceRange[1]}
              </span>

              <Slider
                value={priceRange}
                onValueChange={(value) =>
                  setPriceRange(value)
                }
                min={0}
                max={100}
                step={1}
              />
            </div>

            {/* reset button */}
            <button
              onClick={handleReset}
              className="mt-10 bg-red-100 border border-red-300 px-4 py-2 rounded-md w-full hover:bg-red-800 hover:text-white transition-all duration-300"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-[68%] py-13">
          
          {/* top header */}
          <div className="flex justify-between items-center">
            
            <span className="font-medium">
              Showing {filteredProducts.length} products
            </span>

            <div className="flex items-center gap-3">
              
              <span className="font-semibold">
                Sort By:
              </span>

              <Select
                onValueChange={(value) =>
                  setSortBy(value)
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Featured" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="LW">
                    Price: Low to High
                  </SelectItem>

                  <SelectItem value="HL">
                    Price: High to Low
                  </SelectItem>

                  <SelectItem value="AZ">
                    Name: A-Z
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* products */}
          <div className="pt-10">
            <Feature products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;