import type { MenuItem } from "@/backend";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateMenuItem,
  useDeleteMenuItem,
  useMenuItems,
  useUpdateMenuItem,
} from "@/hooks/useQueries";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const CATEGORIES = ["Breakfast", "Indo-Chinese", "International", "Set Menus"];

interface FormState {
  category: string;
  name: string;
  description: string;
  price: string;
  isAvailable: boolean;
}

const defaultForm: FormState = {
  category: "Breakfast",
  name: "",
  description: "",
  price: "",
  isAvailable: true,
};

export default function AdminMenusPage() {
  const { data: items, isLoading } = useMenuItems();
  const createMenuItem = useCreateMenuItem();
  const updateMenuItem = useUpdateMenuItem();
  const deleteMenuItem = useDeleteMenuItem();

  const [filterCat, setFilterCat] = useState("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<FormState>(defaultForm);

  const filtered = items
    ? filterCat === "All"
      ? items
      : items.filter((i) => i.category === filterCat)
    : [];

  const openAdd = () => {
    setEditItem(null);
    setForm(defaultForm);
    setDialogOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({
      category: item.category,
      name: item.name,
      description: item.description,
      price: item.price,
      isAvailable: item.isAvailable,
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      toast.error("Name and price are required.");
      return;
    }
    try {
      if (editItem) {
        await updateMenuItem.mutateAsync({ id: editItem.id, ...form });
        toast.success("Menu item updated!");
      } else {
        await createMenuItem.mutateAsync(form);
        toast.success("Menu item added!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save menu item.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this menu item?")) return;
    try {
      await deleteMenuItem.mutateAsync(id);
      toast.success("Menu item deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  };

  return (
    <AdminLayout title="Menu Management">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="font-display font-bold text-2xl uppercase tracking-wide"
            style={{ color: "#C9A84C" }}
          >
            Menu Items
          </h1>
          <p className="text-white/50 text-sm mt-1">
            {items?.length ?? 0} items total
          </p>
        </div>
        <button
          type="button"
          className="btn-gold flex items-center gap-2 text-xs"
          onClick={openAdd}
          data-ocid="admin.primary_button"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
              filterCat === cat
                ? "bg-primary text-[#141516]"
                : "border border-white/20 text-white/60 hover:border-primary hover:text-primary"
            }`}
            data-ocid="admin.tab"
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.loading_state">
          {["a", "b", "c", "d", "e"].map((id) => (
            <Skeleton key={id} className="h-14 bg-white/10" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 border border-white/10"
          data-ocid="admin.empty_state"
        >
          <p className="text-white/40">No menu items found.</p>
        </div>
      ) : (
        <div
          className="border border-white/10 overflow-x-auto"
          data-ocid="admin.table"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-white/50 text-xs uppercase tracking-widest">
                  Name
                </TableHead>
                <TableHead className="text-white/50 text-xs uppercase tracking-widest">
                  Category
                </TableHead>
                <TableHead className="text-white/50 text-xs uppercase tracking-widest">
                  Price
                </TableHead>
                <TableHead className="text-white/50 text-xs uppercase tracking-widest">
                  Status
                </TableHead>
                <TableHead className="text-white/50 text-xs uppercase tracking-widest text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item, i) => (
                <TableRow
                  key={item.id.toString()}
                  className="border-white/10 hover:bg-white/5"
                  data-ocid={`admin.row.${i + 1}`}
                >
                  <TableCell>
                    <div>
                      <p className="text-white font-medium text-sm">
                        {item.name}
                      </p>
                      <p className="text-white/40 text-xs truncate max-w-xs">
                        {item.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-white/60 text-sm">
                      {item.category}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className="font-semibold text-sm"
                      style={{ color: "#C9A84C" }}
                    >
                      {item.price}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={item.isAvailable ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="p-1.5 text-white/40 hover:text-primary transition-colors"
                        data-ocid={`admin.edit_button.${i + 1}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-white/40 hover:text-red-400 transition-colors"
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add/Edit Dialog */}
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
              {editItem ? "Edit Menu Item" : "Add Menu Item"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Category
              </Label>
              <Select
                value={form.category}
                onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}
              >
                <SelectTrigger
                  className="bg-[#111315] border-white/20 text-white"
                  data-ocid="admin.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#111315] border-white/20">
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c} className="text-white">
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Name *
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white"
                placeholder="Dish name"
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
                Price *
              </Label>
              <Input
                value={form.price}
                onChange={(e) =>
                  setForm((p) => ({ ...p, price: e.target.value }))
                }
                className="bg-[#111315] border-white/20 text-white"
                placeholder="e.g. $18"
                required
                data-ocid="admin.input"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.isAvailable}
                onCheckedChange={(v) =>
                  setForm((p) => ({ ...p, isAvailable: v }))
                }
                data-ocid="admin.switch"
              />
              <Label className="text-white/70 text-sm">Available</Label>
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
                disabled={createMenuItem.isPending || updateMenuItem.isPending}
                className="btn-gold flex-1 flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                data-ocid="admin.submit_button"
              >
                {(createMenuItem.isPending || updateMenuItem.isPending) && (
                  <Loader2 className="w-3 h-3 animate-spin" />
                )}
                {editItem ? "Save Changes" : "Add Item"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
