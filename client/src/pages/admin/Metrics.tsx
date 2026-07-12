import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { Redirect } from "wouter";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminMetrics() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    metricName: "",
    value: "",
    period: "",
    source: "",
  });

  const { data: metrics, refetch } = trpc.metrics.list.useQuery();

  const recordMutation = trpc.metrics.record.useMutation({
    onSuccess: () => {
      toast.success(t("metrics.success"));
      setFormData({
        metricName: "",
        value: "",
        period: "",
        source: "",
      });
      setIsAdding(false);
      refetch();
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await recordMutation.mutateAsync({
        metricName: formData.metricName,
        value: parseFloat(formData.value),
        period: formData.period || undefined,
        source: formData.source || undefined,
      });
    } catch (error) {
      toast.error(t("metrics.error"));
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
            {t("metrics.title")}
          </h1>
          <Button
            onClick={() => setIsAdding(!isAdding)}
            className="bg-accent hover:bg-burnt-ember text-accent-foreground"
          >
            {isAdding ? "Cancel" : t("metrics.addMetric")}
          </Button>
        </div>

        {isAdding && (
          <div className="bg-card p-8 rounded-lg border border-border mb-8">
            <h2 className="text-2xl font-bold text-accent mb-6">
              {t("metrics.addMetric")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("metrics.metricName")}
                </label>
                <Input
                  type="text"
                  required
                  value={formData.metricName}
                  onChange={e =>
                    setFormData({ ...formData, metricName: e.target.value })
                  }
                  placeholder="e.g., Total Followers, Monthly Revenue"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">
                  {t("metrics.value")}
                </label>
                <Input
                  type="number"
                  required
                  step="0.01"
                  value={formData.value}
                  onChange={e =>
                    setFormData({ ...formData, value: e.target.value })
                  }
                  className="bg-background border-border"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("metrics.period")}
                  </label>
                  <Input
                    type="text"
                    value={formData.period}
                    onChange={e =>
                      setFormData({ ...formData, period: e.target.value })
                    }
                    placeholder="e.g., January 2024"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-foreground font-medium mb-2">
                    {t("metrics.source")}
                  </label>
                  <Input
                    type="text"
                    value={formData.source}
                    onChange={e =>
                      setFormData({ ...formData, source: e.target.value })
                    }
                    placeholder="e.g., Sugo"
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={recordMutation.isPending}
                className="w-full bg-accent hover:bg-burnt-ember text-accent-foreground"
              >
                {recordMutation.isPending ? "Recording..." : "Record Metric"}
              </Button>
            </form>
          </div>
        )}

        <div className="bg-card p-8 rounded-lg border border-border">
          {!metrics || metrics.length === 0 ? (
            <p className="text-foreground">{t("metrics.noMetrics")}</p>
          ) : (
            <div className="space-y-4">
              {metrics.map((metric: any) => (
                <div
                  key={metric.id}
                  className="flex justify-between items-center p-4 bg-background rounded border border-border"
                >
                  <div>
                    <p className="font-bold text-accent">{metric.metricName}</p>
                    <p className="text-sm text-muted-foreground">
                      {metric.period && `${metric.period} • `}
                      {metric.source && `Source: ${metric.source}`}
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-accent">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
