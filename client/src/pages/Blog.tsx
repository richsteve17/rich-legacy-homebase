import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { format } from "date-fns";

export default function Blog() {
  const { t } = useLanguage();
  const { data: posts, isLoading } = trpc.blog.list.useQuery();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-bold text-accent mb-4 text-center">
            {t("blog.title")}
          </h1>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            {t("blog.subtitle")}
          </p>

          {isLoading ? (
            <div className="text-center text-foreground">Loading...</div>
          ) : !posts || posts.length === 0 ? (
            <div className="text-center text-foreground">{t("blog.noPostsYet")}</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <a className="bg-card p-6 rounded-lg border border-border hover:border-accent transition group">
                    <h3 className="text-xl font-bold text-accent mb-2 group-hover:text-flame-glow transition">
                      {post.title}
                    </h3>
                    <p className="text-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                      <span>{post.views} views</span>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
