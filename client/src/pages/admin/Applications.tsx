import { useAuth } from "@/_core/hooks/useAuth";
import { useAdminTranslation } from "@/_core/hooks/useAdminTranslation";
import { Redirect } from "wouter";
import Navigation from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminApplications() {
  const { user, loading } = useAuth();
  const t = useAdminTranslation();
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>();

  const { data: applications, refetch } = trpc.applications.list.useQuery({
    status: selectedStatus,
  });

  const updateMutation = trpc.applications.updateStatus.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Application updated");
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

      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-display font-bold text-accent mb-8">
          {t("applications.title")}
        </h1>

        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setSelectedStatus(undefined)}
            className={`px-4 py-2 rounded transition ${
              selectedStatus === undefined
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border text-foreground hover:border-accent"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedStatus("pending")}
            className={`px-4 py-2 rounded transition ${
              selectedStatus === "pending"
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border text-foreground hover:border-accent"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setSelectedStatus("approved")}
            className={`px-4 py-2 rounded transition ${
              selectedStatus === "approved"
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border text-foreground hover:border-accent"
            }`}
          >
            Approved
          </button>
          <button
            onClick={() => setSelectedStatus("rejected")}
            className={`px-4 py-2 rounded transition ${
              selectedStatus === "rejected"
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border text-foreground hover:border-accent"
            }`}
          >
            Rejected
          </button>
        </div>

        <div className="space-y-4">
          {!applications || applications.length === 0 ? (
            <div className="text-center text-foreground py-12">
              No applications found
            </div>
          ) : (
            applications.map((app: any) => (
              <div
                key={app.id}
                className="bg-card p-6 rounded-lg border border-border"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-accent">
                      {app.name}
                    </h3>
                    <p className="text-foreground">{app.email}</p>
                    <p className="text-muted-foreground text-sm">
                      {app.platform} - @{app.platformHandle}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      app.status === "pending"
                        ? "bg-yellow-500/20 text-yellow-200"
                        : app.status === "approved"
                          ? "bg-green-500/20 text-green-200"
                          : "bg-red-500/20 text-red-200"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>

                <div className="mb-4 space-y-2 text-foreground">
                  <p>
                    <strong>Followers:</strong> {app.followers || "N/A"}
                  </p>
                  <p>
                    <strong>Experience:</strong>{" "}
                    {app.experience || "Not provided"}
                  </p>
                  <p>
                    <strong>Motivation:</strong>{" "}
                    {app.motivation || "Not provided"}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Submitted: {format(new Date(app.createdAt), "MMM d, yyyy")}
                  </p>
                </div>

                {app.status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        updateMutation.mutate({
                          id: app.id,
                          status: "approved",
                        })
                      }
                      disabled={updateMutation.isPending}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      onClick={() =>
                        updateMutation.mutate({
                          id: app.id,
                          status: "rejected",
                        })
                      }
                      disabled={updateMutation.isPending}
                      variant="destructive"
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
