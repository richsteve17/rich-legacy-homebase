import { useState } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { format } from "date-fns";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";

export default function FamilyWall() {
  const { user, loading } = useAuth();
  const { t } = useLanguage();
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportMessage, setSupportMessage] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const { data: posts, isLoading: postsLoading } =
    trpc.family.posts.list.useQuery(undefined, { enabled: !!user });

  const supportMutation = trpc.family.support.submit.useMutation({
    onSuccess: () => {
      toast.success(t("family.supportSuccess"));
      setSupportMessage("");
      setSupportOpen(false);
    },
    onError: () => toast.error(t("family.supportError")),
  });

  const passwordMutation = trpc.auth.changePassword.useMutation({
    onSuccess: () => {
      toast.success(t("family.passwordSuccess"));
      setCurrentPassword("");
      setNewPassword("");
    },
    onError: () => toast.error(t("family.passwordError")),
  });

  if (loading) {
    return null;
  }

  if (!user) {
    return <Redirect to="/admin/login" />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-16 max-w-2xl">
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-display font-bold text-accent mb-2">
              {t("family.title")}
            </h1>
            <p className="text-muted-foreground">{t("family.subtitle")}</p>
          </div>

          <Dialog open={supportOpen} onOpenChange={setSupportOpen}>
            <DialogTrigger asChild>
              <Button className="shrink-0 gap-2">
                <MessageCircle className="size-4" />
                {t("family.needToTalk")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("family.needToTalk")}</DialogTitle>
                <DialogDescription>
                  {t("family.supportPrompt")}
                </DialogDescription>
              </DialogHeader>
              <Textarea
                value={supportMessage}
                onChange={e => setSupportMessage(e.target.value)}
                placeholder={t("family.supportPlaceholder")}
                className="min-h-32"
                autoFocus
              />
              <DialogFooter>
                <Button
                  onClick={() =>
                    supportMutation.mutate({ message: supportMessage })
                  }
                  disabled={!supportMessage.trim() || supportMutation.isPending}
                >
                  {t("family.supportSubmit")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4 mb-12">
          {postsLoading ? null : !posts || posts.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 bg-card rounded-lg border border-border">
              {t("family.noPosts")}
            </div>
          ) : (
            posts.map(post => (
              <div
                key={post.id}
                className="bg-card p-6 rounded-lg border border-border"
              >
                {post.title && (
                  <h3 className="text-lg font-bold text-accent mb-2">
                    {post.title}
                  </h3>
                )}
                <p className="text-foreground whitespace-pre-wrap mb-3">
                  {post.content}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(post.createdAt), "MMM d, yyyy · h:mm a")}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <h2 className="text-lg font-bold text-accent mb-4">
            {t("family.accountTitle")}
          </h2>
          <form
            onSubmit={e => {
              e.preventDefault();
              passwordMutation.mutate({ currentPassword, newPassword });
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="currentPassword">
                {t("family.currentPassword")}
              </Label>
              <Input
                id="currentPassword"
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">{t("family.newPassword")}</Label>
              <Input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={passwordMutation.isPending}
            >
              {t("family.changePassword")}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
