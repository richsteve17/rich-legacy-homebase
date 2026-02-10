import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function Apply() {
  const { t } = useLanguage();
  const submitMutation = trpc.applications.submit.useMutation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    platform: "twitch",
    platformHandle: "",
    followers: "",
    experience: "",
    motivation: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        platform: formData.platform,
        platformHandle: formData.platformHandle,
        followers: formData.followers ? parseInt(formData.followers) : undefined,
        experience: formData.experience,
        motivation: formData.motivation,
      });
      toast.success(t("apply.success"));
      setFormData({
        name: "",
        email: "",
        platform: "twitch",
        platformHandle: "",
        followers: "",
        experience: "",
        motivation: "",
      });
    } catch (error) {
      toast.error(t("apply.error"));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-5xl font-display font-bold text-accent mb-4 text-center">
              {t("apply.title")}
            </h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              {t("apply.subtitle")}
            </p>

            <form
              onSubmit={handleSubmit}
              className="bg-card p-8 rounded-lg border border-border space-y-6"
            >
              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("apply.name")}
                </label>
                <Input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("apply.email")}
                </label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("apply.platform")}
                  </label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="w-full px-3 py-2 bg-background border border-border rounded text-foreground"
                  >
                    <option value="twitch">Twitch</option>
                    <option value="youtube">YouTube</option>
                    <option value="kick">Kick</option>
                    <option value="tiktok">TikTok</option>
                    <option value="bigo">BIGO Live</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("apply.handle")}
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.platformHandle}
                    onChange={(e) =>
                      setFormData({ ...formData, platformHandle: e.target.value })
                    }
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("apply.followers")}
                </label>
                <Input
                  type="number"
                  value={formData.followers}
                  onChange={(e) => setFormData({ ...formData, followers: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("apply.experience")}
                </label>
                <Textarea
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="Tell us about your streaming experience..."
                  className="bg-background border-border min-h-32"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("apply.motivation")}
                </label>
                <Textarea
                  required
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  placeholder="Why do you want to join Rich Legacy?"
                  className="bg-background border-border min-h-32"
                />
              </div>

              <Button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full bg-accent hover:bg-burnt-ember text-accent-foreground"
              >
                {submitMutation.isPending ? "Submitting..." : t("apply.submit")}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
