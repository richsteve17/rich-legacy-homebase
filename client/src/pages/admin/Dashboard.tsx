import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { Button } from "@/components/ui/button";
import { Link, Redirect } from "wouter";
import Navigation from "@/components/Navigation";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();

  if (loading) {
    return null;
  }

  if (user?.role !== "admin") {
    return <Redirect to="/admin/login" />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-display font-bold text-accent mb-8">
          {t("dashboard.title")}
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Link href="/admin/applications">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("applications.title")}
              </h3>
              <p className="text-foreground">Manage streamer applications</p>
            </a>
          </Link>

          <Link href="/admin/blog">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("blog.title")}
              </h3>
              <p className="text-foreground">Create and manage blog posts</p>
            </a>
          </Link>

          <Link href="/admin/metrics">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("metrics.title")}
              </h3>
              <p className="text-foreground">Track agency metrics</p>
            </a>
          </Link>

          <Link href="/admin/family">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("family.title")}
              </h3>
              <p className="text-foreground">
                Post updates and answer support requests
              </p>
            </a>
          </Link>

          <Link href="/admin/streamers">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("streamers.title")}
              </h3>
              <p className="text-foreground">
                Invite streamers and manage the roster
              </p>
            </a>
          </Link>

          <Link href="/admin/settings">
            <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition">
              <h3 className="text-lg font-bold text-accent mb-2">
                {t("settings.title")}
              </h3>
              <p className="text-foreground">Site settings and configuration</p>
            </a>
          </Link>
        </div>

        <div className="bg-card p-8 rounded-lg border border-border">
          <h2 className="text-2xl font-bold text-accent mb-4">
            {t("dashboard.welcome")}
          </h2>
          <p className="text-foreground mb-6">
            Welcome to the Rich Legacy admin panel. Use the navigation above to
            manage applications, create blog content, and track agency metrics.
          </p>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
