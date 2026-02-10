import Navigation from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { useRoute } from "wouter";
import { format } from "date-fns";
import { Streamdown } from "streamdown";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug as string;

  const { data: post, isLoading } = trpc.blog.getBySlug.useQuery(slug, {
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20 text-center text-foreground">
          Loading...
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20 text-center text-foreground">
          Post not found
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-5xl font-display font-bold text-accent mb-4">{post.title}</h1>

          <div className="flex gap-4 text-muted-foreground mb-8 pb-8 border-b border-border">
            <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
            {post.category && <span className="text-accent">{post.category}</span>}
            <span>{post.views} views</span>
          </div>

          <div className="prose prose-invert max-w-none">
            <Streamdown>{post.content}</Streamdown>
          </div>

          {post.tags && Array.isArray(post.tags) && (post.tags as any[]).length > 0 ? (
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex gap-2 flex-wrap">
                {(post.tags as string[]).map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}
