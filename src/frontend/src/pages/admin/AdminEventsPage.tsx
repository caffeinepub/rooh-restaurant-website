import type { EventOffering } from "@/backend";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateEventOffering,
  useDeleteEventOffering,
  useEventOfferings,
  useUpdateEventOffering,
} from "@/hooks/useQueries";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FormState {
  title: string;
  description: string;
  features: string; // comma-separated
  imageUrl: string;
}

const defaultForm: FormState = {
  title: "",
  description: "",
  features: "",
  imageUrl: "",
};

export default function AdminEventsPage() {
  const { data: offerings, isLoading } = useEventOfferings();
  const create = useCreateEventOffering();
  const update = useUpdateEventOffering();
  const deleteOff = useDeleteEventOffering();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<EventOffering | null>(null);
  const [form, setForm] = useState<FormState>(defaultForm);

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setDialogOpen(true);
  };

  const openEdit = (item: EventOffering) => {
    setEditItem(item);
    setForm({
      title: item.title,
      description: item.description,
      features: item.features.join(", "),
      imageUrl: item.imageUrl,
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) {
      toast.error("Title is required.");
      return;
    }
    const features = form.features
      .split(",")
      .map((f) => f.trim())
      .filter(Boolean);
    try {
      if (editItem) {
        await update.mutateAsync({
          id: editItem.id,
          title: form.title,
          description: form.description,
          features,
          imageUrl: form.imageUrl,
        });
        toast.success("Event offering updated!");
      } else {
        await create.mutateAsync({
          title: form.title,
          description: form.description,
          features,
          imageUrl: form.imageUrl,
        });
        toast.success("Event offering added!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this event offering?")) return;
    try {
      await deleteOff.mutateAsync(id);
      toast.success("Event offering deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  };

  return (
    <AdminLayout title="Events Management">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="font-display font-bold text-2xl uppercase tracking-wide"
            style={{ color: "#C9A84C" }}
          >
            Event Offerings
          </h1>
          <p className="text-white/50 text-sm mt-1">
            {offerings?.length ?? 0} offerings
          </p>
        </div>
        <button
          type="button"
          className="btn-gold flex items-center gap-2 text-xs"
          onClick={openAdd}
          data-ocid="admin.primary_button"
        >
          <Plus className="w-4 h-4" /> Add Offering
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-4" data-ocid="admin.loading_state">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={`skel-${i * 31 + 7}`} className="h-32 bg-white/10" />
          ))}
        </div>
      ) : !offerings || offerings.length === 0 ? (
        <div
          className="text-center py-16 border border-white/10"
          data-ocid="admin.empty_state"
        >
          <p className="text-white/40">No event offerings yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offerings.map((off, i) => (
            <div
              key={off.id.toString()}
              className="bg-[#1A1D1F] border border-white/10 p-5"
              data-ocid={`admin.item.${i + 1}`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3
                  className="font-display font-semibold text-lg"
                  style={{ color: "#C9A84C" }}
                >
                  {off.title}
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(off)}
                    className="p-1.5 text-white/40 hover:text-primary"
                    data-ocid={`admin.edit_button.${i + 1}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(off.id)}
                    className="p-1.5 text-white/40 hover:text-red-400"
                    data-ocid={`admin.delete_button.${i + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-white/60 text-sm mb-3">{off.description}</p>
              <div className="flex flex-wrap gap-1">
                {off.features.map((f, j) => (
                  <span
                    key={`feat-${j * 37 + 11}`}
                    className="text-xs px-2 py-0.5 bg-white/10 text-white/60"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-[#1A1D1F] border-white/10 text-white"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle
              className="font-display uppercase tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              {editItem ? "Edit Event Offering" : "Add Event Offering"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Title *
              </Label>
              <Input
                value={form.title}
                onChange={(e) =>
                  setForm((p) => ({ ...p, title: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white"
                required
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Description
              </Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white resize-none"
                rows={3}
                data-ocid="admin.textarea"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Features (comma-separated)
              </Label>
              <Textarea
                value={form.features}
                onChange={(e) =>
                  setForm((p) => ({ ...p, features: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white resize-none"
                rows={2}
                placeholder="Feature 1, Feature 2, Feature 3"
                data-ocid="admin.textarea"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Image URL
              </Label>
              <Input
                value={form.imageUrl}
                onChange={(e) =>
                  setForm((p) => ({ ...p, imageUrl: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white"
                placeholder="https://..."
                data-ocid="admin.input"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="btn-gold-outline flex-1 text-xs"
                data-ocid="admin.cancel_button"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={create.isPending || update.isPending}
                className="btn-gold flex-1 flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                data-ocid="admin.submit_button"
              >
                {(create.isPending || update.isPending) && (
                  <Loader2 className="w-3 h-3 animate-spin" />
                )}
                {editItem ? "Save Changes" : "Add Offering"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
