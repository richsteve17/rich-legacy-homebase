import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === "admin";
  const isStreamer = user?.role === "streamer";

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">
                  RL
                </span>
              </div>
              <span className="font-display text-xl font-bold text-accent hidden sm:inline">
                Rich Legacy
              </span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-foreground hover:text-accent transition">
                {t("nav.home")}
              </a>
            </Link>
            <Link href="/blog">
              <a className="text-foreground hover:text-accent transition">
                {t("nav.blog")}
              </a>
            </Link>
            <Link href="/apply">
              <a className="text-foreground hover:text-accent transition">
                {t("nav.apply")}
              </a>
            </Link>
            {isAdmin && (
              <Link href="/admin/dashboard">
                <a className="text-foreground hover:text-accent transition">
                  Admin
                </a>
              </Link>
            )}
            {isStreamer && (
              <Link href="/family">
                <a className="text-foreground hover:text-accent transition">
                  {t("family.title")}
                </a>
              </Link>
            )}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex gap-2">
              <button
                onClick={() => setLanguage("es")}
                className={`px-3 py-1 rounded text-sm font-medium transition ${
                  language === "es"
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded text-sm font-medium transition ${
                  language === "en"
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 flex flex-col gap-3">
            <Link href="/">
              <a className="block text-foreground hover:text-accent transition py-2">
                {t("nav.home")}
              </a>
            </Link>
            <Link href="/blog">
              <a className="block text-foreground hover:text-accent transition py-2">
                {t("nav.blog")}
              </a>
            </Link>
            <Link href="/apply">
              <a className="block text-foreground hover:text-accent transition py-2">
                {t("nav.apply")}
              </a>
            </Link>
            {isAdmin && (
              <Link href="/admin/dashboard">
                <a className="block text-foreground hover:text-accent transition py-2">
                  Admin
                </a>
              </Link>
            )}
            {isStreamer && (
              <Link href="/family">
                <a className="block text-foreground hover:text-accent transition py-2">
                  {t("family.title")}
                </a>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
