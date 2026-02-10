import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Flame, Users, Zap } from "lucide-react";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-burnt-ember rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-accent mb-6">
              {t("hero.title")}
            </h1>
            <p className="text-xl md:text-2xl text-foreground mb-8 font-light">
              {t("hero.subtitle")}
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              {t("about.mission")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply">
                <Button size="lg" className="bg-accent hover:bg-burnt-ember text-accent-foreground">
                  {t("hero.cta")}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#about">
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                  {t("hero.learn")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-accent mb-8 text-center">
              {t("about.title")}
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Value 1 */}
              <div className="bg-background p-8 rounded-lg border border-border hover:border-accent transition">
                <Flame className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold text-accent mb-3">Heat, Not Hype</h3>
                <p className="text-foreground">
                  Bold moves, receipts, and consistency. We deliver real results backed by data and dedication.
                </p>
              </div>

              {/* Value 2 */}
              <div className="bg-background p-8 rounded-lg border border-border hover:border-accent transition">
                <Users className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold text-accent mb-3">Familia y Agencia</h3>
                <p className="text-foreground">
                  Community energy + organized execution. We're not just an agency—we're a family.
                </p>
              </div>

              {/* Value 3 */}
              <div className="bg-background p-8 rounded-lg border border-border hover:border-accent transition">
                <Zap className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold text-accent mb-3">Reinvention</h3>
                <p className="text-foreground">
                  The phoenix always comes back hotter. We evolve, adapt, and come back stronger.
                </p>
              </div>
            </div>

            <div className="bg-background p-12 rounded-lg border border-accent/30 text-center">
              <p className="text-lg text-foreground mb-6">
                {t("about.mission")}
              </p>
              <p className="text-accent font-semibold text-lg">
                {t("about.values")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-accent mb-6">
              Ready to Join?
            </h2>
            <p className="text-lg text-foreground mb-8">
              Apply now to become part of the Rich Legacy family. Let's build something legendary together.
            </p>
            <Link href="/apply">
              <Button size="lg" className="bg-accent hover:bg-burnt-ember text-accent-foreground">
                Start Your Application
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 Rich Legacy. Familia y Agencia.</p>
            <p className="text-sm mt-2">Built for streamers. By streamers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
