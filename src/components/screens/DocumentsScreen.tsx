import { useState, useRef } from "react";
// CHANGED: Added Download icon import for the new download button
import { Upload, FileText, Search, Trash2, Pencil, Check, X, Download } from "lucide-react";

interface Doc {
  id: string;
  name: string;
  size: string;
  date: string;
  dataUrl: string;
}

const DocumentsScreen = () => {
  const [docs, setDocs] = useState<Doc[]>(() => {
    const saved = localStorage.getItem("hs_documents");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const saveDocs = (updated: Doc[]) => {
    setDocs(updated);
    localStorage.setItem("hs_documents", JSON.stringify(updated));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const newDoc: Doc = {
          id: crypto.randomUUID(),
          name: file.name,
          size: (file.size / 1024).toFixed(1) + " KB",
          date: new Date().toLocaleDateString(),
          dataUrl: reader.result as string,
        };
        saveDocs([...docs, newDoc]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleDelete = (id: string) => saveDocs(docs.filter((d) => d.id !== id));

  const handleDownload = (doc: Doc) => {
    const link = document.createElement("a");
    link.href = doc.dataUrl;
    link.download = doc.name; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRename = (id: string) => {
    if (!editName.trim()) return;
    saveDocs(docs.map((d) => (d.id === id ? { ...d, name: editName } : d)));
    setEditingId(null);
  };

  const filtered = docs.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="px-4 pt-20 pb-24 max-w-lg mx-auto space-y-5">
      <div className="animate-float-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          MY <span className="text-gradient-primary">DOCUMENTS</span>
        </h1>
        <p className="text-on-surface-variant text-sm font-body mt-2">
          Upload and manage your medical certificates
        </p>
      </div>

      {/* Search */}
      <div className="relative animate-float-up" style={{ animationDelay: "0.05s" }}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search documents..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      {/* Upload Button */}
      <input ref={fileRef} type="file" accept="image/*,.pdf,.doc,.docx" multiple className="hidden" onChange={handleUpload} />
      <button
        onClick={() => fileRef.current?.click()}
        className="w-full glass-card p-5 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-transform animate-float-up cursor-pointer"
        style={{ animationDelay: "0.1s" }}
      >
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Upload className="w-6 h-6 text-primary" />
        </div>
        <div className="text-left">
          <h3 className="font-display font-bold text-foreground">Upload Document</h3>
          <p className="text-sm text-on-surface-variant font-body">PDF, DOC, or Images</p>
        </div>
      </button>

      {/* Document List */}
      <div className="space-y-3">
        {filtered.length === 0 && docs.length > 0 && (
          <p className="text-center text-on-surface-variant font-body text-sm py-8">No documents match your search</p>
        )}
        {filtered.length === 0 && docs.length === 0 && (
          <p className="text-center text-on-surface-variant font-body text-sm py-8">No documents uploaded yet</p>
        )}
        {filtered.map((doc, i) => (
          <div
            key={doc.id}
            className="glass-card p-4 flex items-center gap-4 animate-float-up"
            style={{ animationDelay: `${0.15 + i * 0.05}s` }}
          >
            <div className="w-10 h-10 rounded-xl bg-[hsl(var(--surface-container-high))] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              {editingId === doc.id ? (
                <div className="flex items-center gap-2">
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleRename(doc.id)}
                    className="flex-1 px-2 py-1 rounded-lg bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                    autoFocus
                  />
                  <button onClick={() => handleRename(doc.id)} className="p-1 text-success-glow"><Check className="w-4 h-4" /></button>
                  <button onClick={() => setEditingId(null)} className="p-1 text-on-surface-variant"><X className="w-4 h-4" /></button>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-bold text-foreground text-sm truncate">{doc.name}</h3>
                  <p className="text-xs text-on-surface-variant font-body">{doc.size} • {doc.date}</p>
                </>
              )}
            </div>
            {/* CHANGED: Added download button before rename and delete buttons */}
            {editingId !== doc.id && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleDownload(doc)}
                  className="p-2 rounded-lg hover:bg-primary/10 text-on-surface-variant hover:text-primary transition-colors"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { setEditingId(doc.id); setEditName(doc.name); }}
                  className="p-2 rounded-lg hover:bg-accent/50 text-on-surface-variant hover:text-foreground transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="p-2 rounded-lg hover:bg-error-glow/10 text-on-surface-variant hover:text-error-glow transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentsScreen;
