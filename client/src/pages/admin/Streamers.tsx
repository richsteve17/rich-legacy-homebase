import { useState } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { trpc } from "@/lib/trpc";
import { TRPCClientError } from "@trpc/client";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { toast } from "sonner";
import { Copy } from "lucide-react";

export default function AdminStreamers() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [credentials, setCredentials] = useState<{
    email: string;
    tempPassword: string;
  } | null>(null);

  const { data: streamers, refetch } = trpc.family.streamers.list.useQuery();

  const inviteMutation = trpc.family.streamers.invite.useMutation({
    onSuccess: result => {
      toast.success(t("streamers.success"));
      setCredentials(result);
      setName("");
      setEmail("");
      refetch();
    },
    onError: error => {
      const message =
        error instanceof TRPCClientError ? error.message : t("streamers.error");
      toast.error(message);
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
          {t("streamers.title")}
        </h1>

        <div className="bg-card p-6 rounded-lg border border-border mb-6">
          <h2 className="text-lg font-bold text-accent mb-4">
            {t("streamers.invite")}
          </h2>
          <form
            onSubmit={e => {
              e.preventDefault();
              inviteMutation.mutate({ name, email });
            }}
            className="flex flex-col sm:flex-row gap-3 items-end"
          >
            <div className="space-y-2 flex-1 w-full">
              <Label htmlFor="streamerName">{t("streamers.name")}</Label>
              <Input
                id="streamerName"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 flex-1 w-full">
              <Label htmlFor="streamerEmail">{t("streamers.email")}</Label>
              <Input
                id="streamerEmail"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              disabled={inviteMutation.isPending}
              className="w-full sm:w-auto"
            >
              {t("streamers.invite")}
            </Button>
          </form>

          {credentials && (
            <div className="mt-5 p-4 rounded-lg bg-background border border-accent/40">
              <p className="text-sm text-muted-foreground mb-2">
                {credentials.email}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <code className="text-lg font-mono text-accent">
                  {credentials.tempPassword}
                </code>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(credentials.tempPassword);
                    toast.success("Copied");
                  }}
                  className="p-1.5 rounded hover:bg-muted transition"
                  aria-label="Copy password"
                >
                  <Copy className="size-4" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                {t("streamers.inviteHint")}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {!streamers || streamers.length === 0 ? (
            <div className="text-muted-foreground bg-card p-6 rounded-lg border border-border">
              {t("streamers.noStreamers")}
            </div>
          ) : (
            streamers.map(streamer => (
              <div
                key={streamer.id}
                className="bg-card p-5 rounded-lg border border-border flex items-center justify-between"
              >
                <div>
                  <p className="font-bold text-foreground">
                    {streamer.name || streamer.email}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {streamer.email}
                  </p>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <p>
                    {t("streamers.joined")}:{" "}
                    {format(new Date(streamer.createdAt), "MMM d, yyyy")}
                  </p>
                  <p>
                    {t("streamers.lastSignedIn")}:{" "}
                    {format(
                      new Date(streamer.lastSignedIn),
                      "MMM d, yyyy · h:mm a"
                    )}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
