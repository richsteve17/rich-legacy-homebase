import { useState } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { trpc } from "@/lib/trpc";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import { toast } from "sonner";

export default function AdminFamily() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const { data: posts, refetch: refetchPosts } =
    trpc.family.posts.list.useQuery();
  const { data: requests, refetch: refetchRequests } =
    trpc.family.support.list.useQuery({ status: "open" });

  const postMutation = trpc.family.posts.create.useMutation({
    onSuccess: () => {
      toast.success(t("family.postSuccess"));
      setTitle("");
      setContent("");
      refetchPosts();
    },
    onError: () => toast.error(t("family.postError")),
  });

  const resolveMutation = trpc.family.support.resolve.useMutation({
    onSuccess: () => {
      toast.success(t("family.resolveSuccess"));
      refetchRequests();
    },
  });

  if (loading) {
    return null;
  }

  if (user?.role !== "admin") {
    return <Redirect to="/admin/login" />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-20 max-w-3xl">
        <h1 className="text-5xl font-display font-bold text-accent mb-8">
          {t("family.title")}
        </h1>

        <div className="bg-card p-6 rounded-lg border border-border mb-6">
          <h2 className="text-lg font-bold text-accent mb-4">
            {t("family.composeTitle")}
          </h2>
          <form
            onSubmit={e => {
              e.preventDefault();
              postMutation.mutate({
                title: title.trim() || undefined,
                content,
              });
            }}
            className="space-y-3"
          >
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title (optional)"
              className="bg-background border-border"
            />
            <Textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder={t("family.composePlaceholder")}
              className="bg-background border-border min-h-28"
              required
            />
            <Button
              type="submit"
              disabled={!content.trim() || postMutation.isPending}
            >
              {t("family.post")}
            </Button>
          </form>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">
            {t("family.supportInbox")}
          </h2>
          {!requests || requests.length === 0 ? (
            <div className="text-muted-foreground bg-card p-6 rounded-lg border border-border">
              {t("family.supportEmpty")}
            </div>
          ) : (
            <div className="space-y-3">
              {requests.map(req => (
                <div
                  key={req.id}
                  className="bg-card p-5 rounded-lg border border-border flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-foreground whitespace-pre-wrap mb-2">
                      {req.message}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(req.createdAt), "MMM d, yyyy · h:mm a")}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => resolveMutation.mutate({ id: req.id })}
                    disabled={resolveMutation.isPending}
                    className="shrink-0"
                  >
                    {t("family.resolve")}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-accent mb-4">
            {t("family.title")}
          </h2>
          <div className="space-y-3">
            {!posts || posts.length === 0 ? (
              <div className="text-muted-foreground bg-card p-6 rounded-lg border border-border">
                {t("family.noPosts")}
              </div>
            ) : (
              posts.map(post => (
                <div
                  key={post.id}
                  className="bg-card p-5 rounded-lg border border-border"
                >
                  {post.title && (
                    <h3 className="font-bold text-accent mb-1">{post.title}</h3>
                  )}
                  <p className="text-foreground whitespace-pre-wrap mb-2">
                    {post.content}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(post.createdAt), "MMM d, yyyy · h:mm a")}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
