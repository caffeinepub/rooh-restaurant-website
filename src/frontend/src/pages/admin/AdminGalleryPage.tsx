import { ExternalBlob } from "@/backend";
import type { GalleryItem } from "@/backend";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@/hooks/useActor";
import {
  useDeleteGalleryItem,
  useGalleryItems,
  useUpdateGalleryItem,
} from "@/hooks/useQueries";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const GALLERY_CATS = ["Food", "Ambiance", "Events"];

export default function AdminGalleryPage() {
  const { data: items, isLoading } = useGalleryItems();
  const deleteItem = useDeleteGalleryItem();
  const updateItem = useUpdateGalleryItem();
  const { actor } = useActor();
  const qc = useQueryClient();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [newCaption, setNewCaption] = useState("");
  const [newCategory, setNewCategory] = useState("Food");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const [editItem, setEditItem] = useState<GalleryItem | null>(null);
  const [editCaption, setEditCaption] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const openUpload = () => {
    setNewCaption("");
    setNewCategory("Food");
    setUploadDialogOpen(true);
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file || !actor) return;
    setUploading(true);
    setUploadProgress(0);
    try {
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
      await actor.createGalleryItem(blob, newCaption, newCategory);
      await qc.invalidateQueries({ queryKey: ["galleryItems"] });
      toast.success("Image uploaded!");
      setUploadDialogOpen(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      toast.error("Upload failed.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const openEdit = (item: GalleryItem) => {
    setEditItem(item);
    setEditCaption(item.caption);
    setEditCategory(item.category);
    setEditDialogOpen(true);
  };

  const handleEditSave = async () => {
    if (!editItem) return;
    try {
      await updateItem.mutateAsync({
        id: editItem.id,
        caption: editCaption,
        category: editCategory,
      });
      toast.success("Updated!");
      setEditDialogOpen(false);
    } catch {
      toast.error("Failed to update.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this gallery image?")) return;
    try {
      await deleteItem.mutateAsync(id);
      toast.success("Image deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  };

  return (
    <AdminLayout title="Gallery Management">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="font-display font-bold text-2xl uppercase tracking-wide"
            style={{ color: "#C9A84C" }}
          >
            Gallery
          </h1>
          <p className="text-white/50 text-sm mt-1">
            {items?.length ?? 0} images
          </p>
        </div>
        <button
          type="button"
          className="btn-gold flex items-center gap-2 text-xs"
          onClick={openUpload}
          data-ocid="admin.upload_button"
        >
          <Plus className="w-4 h-4" /> Upload Image
        </button>
      </div>

      {isLoading ? (
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          data-ocid="admin.loading_state"
        >
          {["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => (
            <Skeleton key={id} className="aspect-square bg-white/10" />
          ))}
        </div>
      ) : !items || items.length === 0 ? (
        <div
          className="text-center py-16 border border-dashed border-white/20"
          data-ocid="admin.empty_state"
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-white/20" />
          <p className="text-white/40">
            No gallery images yet. Upload your first image.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={item.id.toString()}
              className="group relative overflow-hidden bg-[#1A1D1F]"
              data-ocid={`admin.item.${i + 1}`}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image.getDirectURL()}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-200 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/20 hover:bg-primary rounded-full"
                  data-ocid={`admin.edit_button.${i + 1}`}
                >
                  <Pencil className="w-4 h-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/20 hover:bg-red-500 rounded-full"
                  data-ocid={`admin.delete_button.${i + 1}`}
                >
                  <Trash2 className="w-4 h-4 text-white" />
                </button>
              </div>
              <div className="p-2">
                <p className="text-white/70 text-xs truncate">
                  {item.caption || "No caption"}
                </p>
                <p className="text-white/40 text-xs">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent
          className="bg-[#1A1D1F] border-white/10 text-white"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle
              className="font-display uppercase tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              Upload Gallery Image
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Image File
              </Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="w-full text-white/70 file:mr-3 file:py-2 file:px-4 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-primary file:text-[#141516] file:border-0 file:cursor-pointer"
                data-ocid="admin.dropzone"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Caption
              </Label>
              <Input
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                className="bg-[#111315] border-white/20 text-white"
                placeholder="Describe this image"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Category
              </Label>
              <Select value={newCategory} onValueChange={setNewCategory}>
                <SelectTrigger
                  className="bg-[#111315] border-white/20 text-white"
                  data-ocid="admin.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#111315] border-white/20">
                  {GALLERY_CATS.map((c) => (
                    <SelectItem key={c} value={c} className="text-white">
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {uploading && (
              <div>
                <p className="text-white/50 text-xs mb-2">
                  Uploading... {uploadProgress}%
                </p>
                <Progress value={uploadProgress} className="h-1" />
              </div>
            )}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setUploadDialogOpen(false)}
                className="btn-gold-outline flex-1 text-xs"
                data-ocid="admin.cancel_button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading || !actor}
                className="btn-gold flex-1 flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                data-ocid="admin.confirm_button"
              >
                {uploading && <Loader2 className="w-3 h-3 animate-spin" />}
                {uploading ? "Uploading..." : "Upload Image"}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent
          className="bg-[#1A1D1F] border-white/10 text-white"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle
              className="font-display uppercase tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              Edit Gallery Item
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Caption
              </Label>
              <Input
                value={editCaption}
                onChange={(e) => setEditCaption(e.target.value)}
                className="bg-[#111315] border-white/20 text-white"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs uppercase tracking-widest mb-1.5 block">
                Category
              </Label>
              <Select value={editCategory} onValueChange={setEditCategory}>
                <SelectTrigger
                  className="bg-[#111315] border-white/20 text-white"
                  data-ocid="admin.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#111315] border-white/20">
                  {GALLERY_CATS.map((c) => (
                    <SelectItem key={c} value={c} className="text-white">
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setEditDialogOpen(false)}
                className="btn-gold-outline flex-1 text-xs"
                data-ocid="admin.cancel_button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleEditSave}
                disabled={updateItem.isPending}
                className="btn-gold flex-1 flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                data-ocid="admin.save_button"
              >
                {updateItem.isPending && (
                  <Loader2 className="w-3 h-3 animate-spin" />
                )}
                Save Changes
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
