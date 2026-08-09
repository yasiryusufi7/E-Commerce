import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CiShoppingCart } from "react-icons/ci";
import { FiUserPlus } from "react-icons/fi";
import { FiShoppingBag } from "react-icons/fi";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about-us", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [isEmpty] = React.useState(true);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur-md border-b border-wine-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* LOGO */}
          <NavLink to="/" className="shrink-0">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-wine-900 tracking-tight">
              Heritage Threads
            </h1>
          </NavLink>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative font-medium text-sm tracking-wide transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-wine-500 after:transition-all after:duration-300 ${
                    isActive
                      ? "text-wine-600 after:w-full"
                      : "text-plum-700 hover:text-wine-600 after:w-0 hover:after:w-full"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* CART */}
            <Sheet
              open={cartOpen}
              onOpenChange={(open) => setCartOpen(open)}
            >
              <SheetTrigger asChild>
                <button
                  aria-label="Open cart"
                  className="relative p-2.5 rounded-full text-wine-900 hover:bg-wine-100 transition-colors cursor-pointer"
                >
                  <CiShoppingCart size={24} />
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Your Cart</SheetTitle>
                  <SheetDescription>
                    {isEmpty ? (
                      <div className="flex flex-col gap-5 items-center justify-center text-center h-[70vh] px-4">
                        <div className="w-24 h-24 rounded-full bg-wine-100 flex items-center justify-center">
                          <FiShoppingBag size={48} className="text-wine-500" />
                        </div>
                        <h1 className="text-2xl font-serif font-bold text-wine-900">
                          Your Cart is Empty
                        </h1>
                        <p className="text-sm text-plum-700 max-w-[240px]">
                          Discover our beautiful collection of traditional attire
                        </p>
                        <NavLink to="/shop" onClick={() => setCartOpen(false)}>
                          <button className="px-7 py-2.5 text-sm font-semibold text-white rounded-xl shadow bg-wine-600 hover:bg-wine-500 transition-colors cursor-pointer">
                            Start Shopping
                          </button>
                        </NavLink>
                      </div>
                    ) : (
                      <div>Cart</div>
                    )}
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>

            {/* SIGN IN / SIGN UP — desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <NavLink to="/signin">
                <button className="px-4 py-2 text-sm font-semibold text-wine-700 border border-wine-300 rounded-lg hover:bg-wine-600 hover:text-white hover:border-wine-600 transition-colors cursor-pointer">
                  Sign in
                </button>
              </NavLink>
              <NavLink to="/signup">
                <button className="px-4 py-2 text-sm font-semibold text-white bg-wine-700 rounded-lg hover:bg-wine-600 transition-colors cursor-pointer">
                  Sign up
                </button>
              </NavLink>
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2.5 rounded-full text-wine-900 hover:bg-wine-100 transition-colors cursor-pointer"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-72">
          <SheetHeader className="border-b border-wine-100 pb-4">
            <SheetTitle className="font-serif text-xl font-bold text-wine-900">
              Heritage Threads
            </SheetTitle>
            <SheetDescription className="hidden">
              Navigation menu
            </SheetDescription>
          </SheetHeader>

          <nav className="flex flex-col gap-1 px-2 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? "bg-wine-100 text-wine-700"
                      : "text-plum-700 hover:bg-cream-100 hover:text-wine-600"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto px-2 pb-6 flex flex-col gap-2 border-t border-wine-100 pt-6">
            <NavLink to="/signin" onClick={() => setMenuOpen(false)}>
              <button className="w-full px-4 py-2.5 text-sm font-semibold text-wine-700 border border-wine-300 rounded-xl hover:bg-wine-600 hover:text-white hover:border-wine-600 transition-colors cursor-pointer">
                Sign in
              </button>
            </NavLink>
            <NavLink to="/signup" onClick={() => setMenuOpen(false)}>
              <button className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-wine-700 rounded-xl hover:bg-wine-600 transition-colors cursor-pointer">
                Create account
              </button>
            </NavLink>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;
