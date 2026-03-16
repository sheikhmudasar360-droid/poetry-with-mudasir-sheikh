import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Poem } from "../backend";
import {
  useAddPoem,
  useAllPoems,
  useDeletePoem,
  useUpdatePoem,
} from "../hooks/useQueries";

const CATEGORIES = ["Love", "Life", "Nature", "Spiritual"];
const ADMIN_SKELETON_KEYS = ["adk-1", "adk-2", "adk-3", "adk-4"];

interface PoemFormState {
  title: string;
  category: string;
  content: string;
}

const EMPTY_FORM: PoemFormState = { title: "", category: "Love", content: "" };

export function AdminPage() {
  const { data: poems = [], isLoading } = useAllPoems();
  const addPoem = useAddPoem();
  const updatePoem = useUpdatePoem();
  const deletePoem = useDeletePoem();

  const [showForm, setShowForm] = useState(false);
  const [editingPoem, setEditingPoem] = useState<Poem | null>(null);
  const [form, setForm] = useState<PoemFormState>(EMPTY_FORM);

  const isEditing = !!editingPoem;
  const isSaving = addPoem.isPending || updatePoem.isPending;

  const openAddForm = () => {
    setEditingPoem(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditForm = (poem: Poem) => {
    setEditingPoem(poem);
    setForm({
      title: poem.title,
      category: poem.category,
      content: poem.content,
    });
    setShowForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingPoem(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    try {
      if (isEditing && editingPoem) {
        await updatePoem.mutateAsync({ id: editingPoem.id, input: form });
        toast.success("Poem updated successfully");
      } else {
        await addPoem.mutateAsync(form);
        toast.success("Poem added successfully");
      }
      cancelForm();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deletePoem.mutateAsync(id);
      toast.success("Poem deleted");
    } catch {
      toast.error("Failed to delete poem");
    }
  };

  return (
    <main className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground font-sans mt-1">
              Manage the poetry collection
            </p>
          </div>
          {!showForm && (
            <Button
              onClick={openAddForm}
              data-ocid="admin.add_button"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Poem
            </Button>
          )}
        </div>

        {/* Poem Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-xl border border-border bg-card shadow-parchment p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-semibold">
                {isEditing ? "Edit Poem" : "Add New Poem"}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={cancelForm}
                data-ocid="admin.cancel_button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={form.title}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="Poem title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, category: v }))
                    }
                  >
                    <SelectTrigger id="category" data-ocid="admin.poem.select">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Poem Content</Label>
                <Textarea
                  id="content"
                  value={form.content}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, content: e.target.value }))
                  }
                  placeholder="Write the poem here, one line per verse..."
                  rows={10}
                  className="font-display leading-loose resize-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={cancelForm}
                  data-ocid="admin.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSaving}
                  data-ocid="admin.save_button"
                  className="gap-2"
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  {isSaving
                    ? "Saving..."
                    : isEditing
                      ? "Update Poem"
                      : "Save Poem"}
                </Button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Poems table */}
        {isLoading ? (
          <div data-ocid="poem.loading_state" className="space-y-3">
            {ADMIN_SKELETON_KEYS.map((key) => (
              <Skeleton key={key} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : poems.length === 0 ? (
          <div
            data-ocid="poem.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <div className="text-4xl mb-4 opacity-30">❧</div>
            <p className="font-display text-xl">No poems yet</p>
            <p className="text-sm mt-1 font-sans">
              Click “Add Poem” to get started
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="bg-muted/50 px-4 py-3 border-b border-border grid grid-cols-12 gap-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <div className="col-span-5">Title</div>
              <div className="col-span-3">Category</div>
              <div className="col-span-4 text-right">Actions</div>
            </div>

            {poems.map((poem, i) => (
              <motion.div
                key={String(poem.id)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-12 gap-4 items-center px-4 py-3 border-b border-border last:border-0 bg-card hover:bg-muted/30 transition-colors"
              >
                <div className="col-span-5">
                  <p className="font-display font-medium text-sm text-foreground truncate">
                    {poem.title}
                  </p>
                </div>
                <div className="col-span-3">
                  <Badge variant="outline" className="text-xs">
                    {poem.category}
                  </Badge>
                </div>
                <div className="col-span-4 flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditForm(poem)}
                    data-ocid={`admin.poem.edit_button.${i + 1}`}
                    className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        data-ocid={`admin.poem.delete_button.${i + 1}`}
                        className="h-8 gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete “{poem.title}”?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. The poem will be
                          permanently removed.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-ocid="admin.cancel_button">
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(poem.id)}
                          data-ocid="admin.confirm_button"
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </main>
  );
}
