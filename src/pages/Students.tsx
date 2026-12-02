import { motion } from "framer-motion";
import { Search, Download, FileBarChart, Power, FileSpreadsheet, MessageCircle, MoreVertical, Trash2, PowerOff, KeyRound, ArrowLeftRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Students() {
  const [search, setSearch] = useState("");
  const [showInactive, setShowInactive] = useState(false);
  const [roleFilter, setRoleFilter] = useState<"all" | "aluno" | "cooperado" | "admin" | "moderador">("all");
  const [coopFilter, setCoopFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recent" | "oldest" | "name_asc" | "name_desc" | "enrollment_asc" | "enrollment_desc">("recent");
  const [generating, setGenerating] = useState(false);
  const [emailMap, setEmailMap] = useState<Record<string, string>>({});
  const { user, role } = useAuth();
  const isModerator = role === "moderador";
  const { toast } = useToast();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [hardDeleteFor, setHardDeleteFor] = useState<string | null>(null);
  const [chatLoadingFor, setChatLoadingFor] = useState<string | null>(null);
  const [resetPwdFor, setResetPwdFor] = useState<{ id: string; name: string; email: string } | null>(null);
  const isAdmin = role === "admin";
  const [accessFor, setAccessFor] = useState<{ id: string; name: string; email: string; cpf: string } | null>(null);
  const [accessType, setAccessType] = useState<"cpf" | "email">("cpf");
  const [accessEmail, setAccessEmail] = useState("");

  const openAccessDialog = (s: any) => {
    const email = emailMap[s.user_id] || "";
    const isCpf = /^cpf\d{11}@cooperado\.coopaiba\.com\.br$/i.test(email);
    setAccessFor({ id: s.user_id, name: s.full_name || "Usuário", email, cpf: (s.cpf || "").replace(/\D/g, "") });
    setAccessType(isCpf ? "email" : "cpf");
    setAccessEmail(isCpf ? "" : email);
  };

  const changeAccessMut = useMutation({
    mutationFn: async () => {
      if (!accessFor) return;
      let newEmail: string;
      if (accessType === "cpf") {
        if (accessFor.cpf.length !== 11) throw new Error("Este usuário não tem CPF válido cadastrado.");
        newEmail = `cpf${accessFor.cpf}@cooperado.coopaiba.com.br`;
      } else {
        newEmail = accessEmail.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) throw new Error("Informe um e-mail válido.");
        if (/@cooperado\.coopaiba\.com\.br$/.test(newEmail)) throw new Error("Use um e-mail real.");
      }
      if (newEmail === accessFor.email.toLowerCase()) throw new Error("O usuário já usa esse acesso.");
      const { data, error } = await supabase.functions.invoke("admin-reset-password", {
        body: { userId: accessFor.id, newEmail },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
      return newEmail;
    },
    onSuccess: (newEmail) => {
      if (accessFor && newEmail) setEmailMap((m) => ({ ...m, [accessFor.id]: newEmail }));
      toast({
        title: "Tipo de acesso alterado",
        description: accessType === "cpf" ? "Agora o usuário entra com o CPF e a mesma senha." : `Agora o usuário entra com ${newEmail} e a mesma senha.`,
      });
      setAccessFor(null);
    },
    onError: (e: any) => {
      const msg = String(e.message || "");
      toast({
        title: "Erro ao alterar acesso",
        description: /already|registered|exists/i.test(msg) ? "Esse CPF ou e-mail já está em uso por outra conta." : msg,
        variant: "destructive",
      });
    },
  });

  const resetPasswordMut = useMutation({
    mutationFn: async (userId: string) => {
      const { data, error } = await supabase.functions.invoke("admin-reset-password", {
        body: { userId, password: "Coopaiba@2026" },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
    },
    onSuccess: () => {
      toast({ title: "Senha redefinida", description: "Nova senha: Coopaiba@2026" });
      setResetPwdFor(null);
    },
    onError: (e: any) =>
      toast({ title: "Erro ao redefinir senha", description: e.message, variant: "destructive" }),
  });

  const { data: students = [], isLoading } = useQuery({
    queryKey: ["students-list"],
    queryFn: async () => {
      // Paginate to bypass default 1000-row Supabase limit
      const PAGE = 1000;
      const fetchAll = async <T,>(table: "profiles" | "user_roles", columns: string): Promise<T[]> => {
        const all: T[] = [];
        let from = 0;
        while (true) {
          const { data, error } = await supabase
            .from(table)
            .select(columns)
            .range(from, from + PAGE - 1);
          if (error) throw error;
          const batch = (data ?? []) as unknown as T[];
          all.push(...batch);
          if (batch.length < PAGE) break;
          from += PAGE;
        }
        return all;
      };

      const profiles = await fetchAll<any>(
        "profiles",
        "user_id, full_name, avatar_url, cooperativa, created_at, enrollment_number, is_active, deactivated_at, cpf, data_nascimento"
      );
      const roles = await fetchAll<{ user_id: string; role: string }>("user_roles", "user_id, role");
      const roleMap = new Map(roles.map((r) => [r.user_id, r.role]));
      return profiles
        .map((p) => ({ ...p, role: roleMap.get(p.user_id) ?? "aluno" }))
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },
  });

  const toggleActiveMut = useMutation({
    mutationFn: async ({ userId, reactivate }: { userId: string; reactivate: boolean }) => {
      const { data, error } = await supabase.functions.invoke("delete-user", {
        body: { user_id: userId, reactivate },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ["students-list"] });
      toast({ title: vars.reactivate ? "Aluno reativado" : "Aluno desativado" });
    },
    onError: (e: any) =>
      toast({ title: "Erro", description: e.message, variant: "destructive" }),
  });

  const hardDeleteMut = useMutation({
    mutationFn: async (userId: string) => {
      const { data, error } = await supabase.functions.invoke("delete-user", {
        body: { user_id: userId, hard_delete: true },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["students-list"] });
      toast({ title: "Usuário excluído permanentemente" });
    },
    onError: (e: any) =>
      toast({ title: "Erro ao excluir", description: e.message, variant: "destructive" }),
  });

  const changeRoleMut = useMutation({
    mutationFn: async ({ userId, newRole }: { userId: string; newRole: "aluno" | "cooperado" | "admin" }) => {
      const { data, error } = await supabase.functions.invoke("manage-user-role", {
        body: { user_id: userId, new_role: newRole },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["students-list"] });
      toast({ title: "Tipo de usuário atualizado" });
    },
    onError: (e: any) =>
      toast({ title: "Erro ao alterar tipo", description: e.message, variant: "destructive" }),
  });

  const startChatWith = async (targetUserId: string) => {
    if (!user) return;
    setChatLoadingFor(targetUserId);
    try {
      const { data: existing } = await supabase
        .from("support_conversations")
        .select("id")
        .eq("user_id", targetUserId)
        .maybeSingle();
      if (!existing) {
        const { error } = await supabase
          .from("support_conversations")
          .insert({ user_id: targetUserId, subject: "Mensagem do administrador" });
        if (error) throw error;
      }
      navigate("/support");
    } catch (e: any) {
      toast({ title: "Erro ao abrir chat", description: e.message, variant: "destructive" });
    } finally {
      setChatLoadingFor(null);
    }
  };

  const cooperativas = Array.from(
    new Set(
      students
        .map((s: any) => (s.cooperativa || "").trim())
        .filter((c: string) => c.length > 0)
    )
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));

  const filtered = students
    .filter((s) => {
      const q = search.toLowerCase();
      const matchesSearch =
        (s.full_name || "").toLowerCase().includes(q) ||
        (s.enrollment_number || "").toLowerCase().includes(q) ||
        (s.cpf || "").replace(/\D/g, "").includes(q.replace(/\D/g, "")) ||
        (emailMap[s.user_id] || "").toLowerCase().includes(q);
      const matchesActive = showInactive ? true : s.is_active !== false;
      const matchesRole = roleFilter === "all" ? true : s.role === roleFilter;
      const matchesCoop =
        coopFilter === "all"
          ? true
          : coopFilter === "__none__"
          ? !((s.cooperativa || "").trim())
          : (s.cooperativa || "").trim() === coopFilter;
      return matchesSearch && matchesActive && matchesRole && matchesCoop;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "name_asc":
          return (a.full_name || "").localeCompare(b.full_name || "", "pt-BR");
        case "name_desc":
          return (b.full_name || "").localeCompare(a.full_name || "", "pt-BR");
        case "enrollment_asc":
          return (a.enrollment_number || "").localeCompare(b.enrollment_number || "", "pt-BR");
        case "enrollment_desc":
          return (b.enrollment_number || "").localeCompare(a.enrollment_number || "", "pt-BR");
        case "recent":
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

  const totalAlunos = students.filter((s) => s.role === "aluno" && s.is_active !== false).length;
  const totalCooperados = students.filter((s) => s.role === "cooperado" && s.is_active !== false).length;
  const totalAdmins = students.filter((s) => s.role === "admin" && s.is_active !== false).length;
  const totalModeradores = students.filter((s) => s.role === "moderador" && s.is_active !== false).length;
  const totalInativos = students.filter((s) => s.is_active === false).length;

  const formatBirthDate = (v?: string | null) => {
    if (!v) return "—";
    const [y, m, d] = v.split("T")[0].split("-");
    if (!y || !m || !d) return "—";
    return `${d}/${m}/${y}`;
  };

  const formatCpf = (v?: string | null) => {
    if (!v) return "";
    const d = v.replace(/\D/g, "");
    if (d.length !== 11) return v;
    return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  };

  const fetchEmails = async (userIds: string[]): Promise<Record<string, string>> => {
    if (userIds.length === 0) return {};
    const result: Record<string, string> = {};
    const CHUNK = 200;
    for (let i = 0; i < userIds.length; i += CHUNK) {
      const chunk = userIds.slice(i, i + CHUNK);
      const { data, error } = await supabase.functions.invoke("list-user-emails", {
        body: { user_ids: chunk },
      });
      if (error) throw error;
      Object.assign(result, ((data as any)?.emails ?? {}) as Record<string, string>);
    }
    return result;
  };

  // Carrega e-mails de todos os alunos exibidos
  useEffect(() => {
    if (students.length === 0) return;
    const ids = students.map((s: any) => s.user_id);
    fetchEmails(ids)
      .then(setEmailMap)
      .catch(() => {
        // silencioso: a tabela ainda funciona sem e-mails
      });
  }, [students]);


  const exportCSV = async () => {
    try {
      const emails = { ...emailMap, ...(await fetchEmails(filtered.map((s) => s.user_id).filter((id) => !emailMap[id]))) };
      const header = ["Matrícula", "Nome", "E-mail", "CPF", "Data de Nascimento", "Tipo", "Cooperativa", "Status", "Data de Cadastro"];
      const rows = filtered.map((s) => [
        s.enrollment_number || "",
        (s.full_name || "").replace(/"/g, '""'),
        emails[s.user_id] || "",
        formatCpf((s as any).cpf),
        formatBirthDate((s as any).data_nascimento),
        s.role,
        (s.cooperativa || "").replace(/"/g, '""'),
        s.is_active === false ? "Inativo" : "Ativo",
        new Date(s.created_at).toLocaleDateString("pt-BR"),
      ]);
      const csv = [header, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `alunos-coopaiba-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e: any) {
      toast({ title: "Erro ao exportar", description: e.message, variant: "destructive" });
    }
  };

  const exportFullReport = async () => {
    setGenerating(true);
    try {
      const userIds = filtered.map((s) => s.user_id);
      if (userIds.length === 0) {
        toast({ title: "Nenhum aluno para exportar" });
        setGenerating(false);
        return;
      }

      // Buscar enrollments, certificates, exam_attempts e e-mails em paralelo
      const [enrollRes, certRes, attemptsRes, emailMap] = await Promise.all([
        supabase
          .from("enrollments")
          .select("user_id, progress, courses(title)")
          .in("user_id", userIds),
        supabase
          .from("certificates")
          .select("user_id, status")
          .in("user_id", userIds)
          .eq("status", "emitido"),
        supabase
          .from("exam_attempts")
          .select("user_id, score")
          .in("user_id", userIds),
        fetchEmails(userIds),
      ]);

      const enrollMap = new Map<string, Array<{ title: string; progress: number }>>();
      (enrollRes.data ?? []).forEach((e: any) => {
        const arr = enrollMap.get(e.user_id) ?? [];
        arr.push({ title: e.courses?.title ?? "—", progress: e.progress ?? 0 });
        enrollMap.set(e.user_id, arr);
      });

      const certMap = new Map<string, number>();
      (certRes.data ?? []).forEach((c: any) => {
        certMap.set(c.user_id, (certMap.get(c.user_id) ?? 0) + 1);
      });

      const scoreMap = new Map<string, { sum: number; count: number }>();
      (attemptsRes.data ?? []).forEach((a: any) => {
        const cur = scoreMap.get(a.user_id) ?? { sum: 0, count: 0 };
        cur.sum += Number(a.score) || 0;
        cur.count += 1;
        scoreMap.set(a.user_id, cur);
      });

      const header = [
        "Matrícula",
        "Nome",
        "E-mail",
        "CPF",
        "Data de Nascimento",
        "Tipo",
        "Cooperativa",
        "Status",
        "Data Cadastro",
        "Cursos Matriculados",
        "Progresso Médio (%)",
        "Cursos com Detalhe",
        "Certificados Emitidos",
        "Avaliações Realizadas",
        "Nota Média",
      ];

      const rows = filtered.map((s) => {
        const enrolls = enrollMap.get(s.user_id) ?? [];
        const avgProgress =
          enrolls.length > 0
            ? Math.round(enrolls.reduce((a, b) => a + b.progress, 0) / enrolls.length)
            : 0;
        const courseDetails = enrolls
          .map((e) => `${e.title} (${e.progress}%)`)
          .join(" | ");
        const score = scoreMap.get(s.user_id);
        const avgScore =
          score && score.count > 0 ? (score.sum / score.count).toFixed(1) : "—";
        return [
          s.enrollment_number || "",
          (s.full_name || "").replace(/"/g, '""'),
          emailMap[s.user_id] || "",
          formatCpf((s as any).cpf),
          formatBirthDate((s as any).data_nascimento),
          s.role,
          (s.cooperativa || "").replace(/"/g, '""'),
          s.is_active === false ? "Inativo" : "Ativo",
          new Date(s.created_at).toLocaleDateString("pt-BR"),
          enrolls.length,
          avgProgress,
          courseDetails.replace(/"/g, '""'),
          certMap.get(s.user_id) ?? 0,
          score?.count ?? 0,
          avgScore,
        ];
      });

      const csv = [header, ...rows]
        .map((r) => r.map((v) => `"${v}"`).join(","))
        .join("\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `relatorio-alunos-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "Relatório completo exportado" });
    } catch (e: any) {
      toast({ title: "Erro ao gerar relatório", description: e.message, variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground">Alunos</h1>
          <p className="text-muted-foreground mt-1">{students.length} usuários cadastrados</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button onClick={exportCSV} variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> CSV Simples
          </Button>
          <Button onClick={exportFullReport} disabled={generating} className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            {generating ? "Gerando..." : "Relatório Completo"}
          </Button>
        </div>
      </div>

      {/* Report cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total", value: students.length, color: "bg-primary/10 text-primary" },
          { label: "Alunos", value: totalAlunos, color: "bg-secondary/10 text-secondary" },
          { label: "Cooperados", value: totalCooperados, color: "bg-accent/10 text-accent" },
          { label: "Moderadores", value: totalModeradores, color: "bg-amber-500/10 text-amber-600" },
          { label: "Admins", value: totalAdmins, color: "bg-destructive/10 text-destructive" },
          { label: "Inativos", value: totalInativos, color: "bg-muted text-muted-foreground" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
              <FileBarChart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-card-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-3 lg:items-center flex-wrap">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nome, matrícula, CPF ou e-mail..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as any)}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Tipo" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os tipos</SelectItem>
            <SelectItem value="aluno">Aluno</SelectItem>
            <SelectItem value="cooperado">Cooperado</SelectItem>
            <SelectItem value="moderador">Moderador</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>

        <Select value={coopFilter} onValueChange={setCoopFilter}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Cooperativa" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as cooperativas</SelectItem>
            <SelectItem value="__none__">Sem cooperativa</SelectItem>
            {cooperativas.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Ordenar" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Cadastro mais recente</SelectItem>
            <SelectItem value="oldest">Cadastro mais antigo</SelectItem>
            <SelectItem value="name_asc">Nome (A-Z)</SelectItem>
            <SelectItem value="name_desc">Nome (Z-A)</SelectItem>
            <SelectItem value="enrollment_asc">Matrícula (crescente)</SelectItem>
            <SelectItem value="enrollment_desc">Matrícula (decrescente)</SelectItem>
          </SelectContent>
        </Select>

        <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showInactive}
            onChange={(e) => setShowInactive(e.target.checked)}
            className="rounded border-border"
          />
          Mostrar inativos
        </label>

        {(roleFilter !== "all" || coopFilter !== "all" || search || sortBy !== "recent") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch("");
              setRoleFilter("all");
              setCoopFilter("all");
              setSortBy("recent");
            }}
          >
            Limpar filtros
          </Button>
        )}

        <div className="text-sm text-muted-foreground lg:ml-auto">
          {filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Carregando...</div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
          <div className="overflow-auto max-h-[calc(100vh-280px)]">
            <table className="w-full min-w-[1200px]">
              <thead className="sticky top-0 z-10 bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/80">
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Matrícula</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Aluno</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">CPF</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Nascimento</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">E-mail</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Senha</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Tipo</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Cooperativa</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Cadastro</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => {
                  const inactive = s.is_active === false;
                  const isAdmin = s.role === "admin";
                  const isSelf = s.user_id === user?.id;
                  return (
                    <motion.tr
                      key={s.user_id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${inactive ? "opacity-60" : ""}`}
                    >
                      <td className="py-3 px-4 text-xs font-mono text-muted-foreground">
                        {s.enrollment_number || "—"}
                      </td>
                       <td className="py-3 px-4">
                         <div className="flex items-center gap-3">
                           {(s as any).avatar_url ? (
                             <img
                               src={(s as any).avatar_url}
                               alt={s.full_name || "Avatar"}
                               className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-border"
                               loading="lazy"
                             />
                           ) : (
                             <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                               <span className="text-xs font-bold text-primary-foreground">
                                 {s.full_name?.charAt(0) || "U"}
                               </span>
                             </div>
                           )}
                           <p className="text-sm font-medium text-card-foreground">{s.full_name || "Sem nome"}</p>
                         </div>
                       </td>
                      <td className="py-3 px-4 text-xs font-mono text-muted-foreground whitespace-nowrap">
                        {formatCpf((s as any).cpf) || "—"}
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground whitespace-nowrap">
                        {formatBirthDate((s as any).data_nascimento)}
                      </td>
                       <td className="py-3 px-4 text-sm text-muted-foreground max-w-[280px]">
                         <span className="truncate" title={emailMap[s.user_id] || ""}>
                           {emailMap[s.user_id] || "—"}
                         </span>
                         {role === "admin" && (
                           <Button
                             size="sm"
                             variant="ghost"
                             title="Alterar tipo de acesso (CPF ou e-mail)"
                             className="h-7 mt-1 gap-1 px-2 text-xs"
                             onClick={() => openAccessDialog(s)}
                           >
                             <ArrowLeftRight className="w-3 h-3" />
                             {/^cpf\d{11}@cooperado\.coopaiba\.com\.br$/i.test(emailMap[s.user_id] || "") ? "Acesso: CPF" : "Acesso: e-mail"}
                           </Button>
                         )}
                       </td>
                        <td className="py-3 px-4">
                          {role === "admin" && (
                            <Button
                              size="sm"
                              variant="outline"
                              title="Redefinir senha para padrão (Coopaiba@2026)"
                              className="h-8 gap-1.5 text-xs text-amber-600 border-amber-600/30 hover:bg-amber-500/10 hover:text-amber-600"
                              onClick={() =>
                                setResetPwdFor({
                                  id: s.user_id,
                                  name: s.full_name || "Usuário",
                                  email: emailMap[s.user_id] || "",
                                })
                              }
                            >
                              <KeyRound className="w-3.5 h-3.5" /> Redefinir
                            </Button>
                          )}
                        </td>

                       <td className="py-3 px-4">
                        {isSelf || isAdmin || isModerator ? (
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${s.role === "cooperado" ? "bg-secondary/10 text-secondary" : s.role === "admin" ? "bg-destructive/10 text-destructive" : s.role === "moderador" ? "bg-amber-500/10 text-amber-600" : "bg-primary/10 text-primary"}`}>
                            {s.role === "cooperado" ? "Cooperado" : s.role === "admin" ? "Admin" : s.role === "moderador" ? "Moderador" : "Aluno"}
                          </span>
                        ) : (
                          <Select
                            value={s.role}
                            onValueChange={(v) => changeRoleMut.mutate({ userId: s.user_id, newRole: v as any })}
                            disabled={changeRoleMut.isPending}
                          >
                            <SelectTrigger className="h-8 w-[120px] text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="aluno">Aluno</SelectItem>
                              <SelectItem value="cooperado">Cooperado</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{s.cooperativa || "—"}</td>
                      <td className="py-3 px-4">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${inactive ? "bg-muted text-muted-foreground" : "bg-success/10 text-success"}`}>
                          {inactive ? "Inativo" : "Ativo"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {new Date(s.created_at).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {!isSelf && (
                            <Button
                              size="sm"
                              variant="ghost"
                              title="Iniciar conversa"
                              disabled={chatLoadingFor === s.user_id}
                              onClick={() => startChatWith(s.user_id)}
                              className="text-primary hover:bg-primary/10"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </Button>
                          )}
                          {!isSelf && !isAdmin && !isModerator && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="ghost" title="Mais ações">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => toggleActiveMut.mutate({ userId: s.user_id, reactivate: inactive })}
                                  className={inactive ? "text-success focus:text-success" : ""}
                                >
                                  {inactive ? (
                                    <><Power className="w-4 h-4 mr-2" /> Reativar usuário</>
                                  ) : (
                                    <><PowerOff className="w-4 h-4 mr-2" /> Desativar usuário</>
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => setHardDeleteFor(s.user_id)}
                                  className="text-destructive focus:text-destructive"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" /> Excluir permanentemente
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={11} className="text-center py-8 text-muted-foreground">
                      Nenhum aluno encontrado
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <AlertDialog open={!!hardDeleteFor} onOpenChange={(o) => !o && setHardDeleteFor(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-destructive">Excluir permanentemente?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação <strong>não pode ser desfeita</strong>. O usuário será removido do sistema de
              autenticação e seu perfil será apagado. Registros históricos vinculados (matrículas,
              certificados, notas) podem ser perdidos. Considere "Desativar" para preservar o histórico.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (hardDeleteFor) hardDeleteMut.mutate(hardDeleteFor);
                setHardDeleteFor(null);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir permanentemente
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!accessFor} onOpenChange={(o) => !o && setAccessFor(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Alterar tipo de acesso</AlertDialogTitle>
            <AlertDialogDescription>
              Escolha como <strong>{accessFor?.name}</strong> vai entrar na plataforma. A senha continua a mesma.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-3">
            <Select value={accessType} onValueChange={(v) => setAccessType(v as "cpf" | "email")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cpf">Entrar com CPF</SelectItem>
                <SelectItem value="email">Entrar com e-mail</SelectItem>
              </SelectContent>
            </Select>
            {accessType === "cpf" ? (
              <p className="text-sm text-muted-foreground">
                {accessFor?.cpf.length === 11 ? <>CPF de acesso: <strong>{formatCpf(accessFor.cpf)}</strong></> : "Este usuário não tem CPF cadastrado."}
              </p>
            ) : (
              <input
                type="email"
                value={accessEmail}
                onChange={(e) => setAccessEmail(e.target.value)}
                placeholder="email@exemplo.com"
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
            )}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              disabled={changeAccessMut.isPending}
              onClick={(e) => { e.preventDefault(); changeAccessMut.mutate(); }}
            >
              {changeAccessMut.isPending ? "Salvando..." : "Salvar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!resetPwdFor} onOpenChange={(o) => !o && setResetPwdFor(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Redefinir senha para o padrão?</AlertDialogTitle>
            <AlertDialogDescription>
              A senha de <strong>{resetPwdFor?.name}</strong> ({resetPwdFor?.email}) será
              alterada para <strong>Coopaiba@2026</strong>. O usuário deverá usar essa senha
              no próximo login.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => resetPwdFor && resetPasswordMut.mutate(resetPwdFor.id)}
              disabled={resetPasswordMut.isPending}
            >
              {resetPasswordMut.isPending ? "Redefinindo..." : "Redefinir senha"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
