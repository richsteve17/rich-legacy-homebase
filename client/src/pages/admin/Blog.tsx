import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { Redirect } from "wouter";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminBlog() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
  });

  const createMutation = trpc.blog.create.useMutation({
    onSuccess: () => {
      toast.success(t("blog.success"));
      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        category: "",
        tags: "",
      });
      setIsCreating(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category || undefined,
        tags: formData.tags
          ? formData.tags.split(",").map(t => t.trim())
          : undefined,
      });
    } catch (error) {
      toast.error(t("blog.error"));
    }
  };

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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-display font-bold text-accent">
            {t("blog.title")}
          </h1>
          <Button
            onClick={() => setIsCreating(!isCreating)}
            className="bg-accent hover:bg-burnt-ember text-accent-foreground"
          >
            {isCreating ? "Cancel" : t("blog.createPost")}
          </Button>
        </div>

        {isCreating && (
          <div className="bg-card p-8 rounded-lg border border-border mb-8">
            <h2 className="text-2xl font-bold text-accent mb-6">
              {t("blog.createPost")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("blog.postTitle")}
                </label>
                <Input
                  type="text"
                  required
                  value={formData.title}
                  onChange={e =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  Slug
                </label>
                <Input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={e =>
                    setFormData({ ...formData, slug: e.target.value })
                  }
                  placeholder="url-friendly-slug"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("blog.excerpt")}
                </label>
                <Textarea
                  value={formData.excerpt}
                  onChange={e =>
                    setFormData({ ...formData, excerpt: e.target.value })
                  }
                  className="bg-background border-border min-h-20"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("blog.content")}
                </label>
                <Textarea
                  required
                  value={formData.content}
                  onChange={e =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="bg-background border-border min-h-64"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("blog.category")}
                  </label>
                  <Input
                    type="text"
                    value={formData.category}
                    onChange={e =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("blog.tags")}
                  </label>
                  <Input
                    type="text"
                    value={formData.tags}
                    onChange={e =>
                      setFormData({ ...formData, tags: e.target.value })
                    }
                    placeholder="tag1, tag2, tag3"
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full bg-accent hover:bg-burnt-ember text-accent-foreground"
              >
                {createMutation.isPending ? "Creating..." : "Create Post"}
              </Button>
            </form>
          </div>
        )}

        <div className="bg-card p-8 rounded-lg border border-border">
          <p className="text-foreground">
            Blog management interface coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
