const { createClient } = require("@supabase/supabase-js");

const SB_URL = process.env.SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!SB_URL || !SB_KEY) return res.status(500).json({ error: "Variáveis SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY ausentes na Vercel" });

  const admin = createClient(SB_URL, SB_KEY, { auth: { autoRefreshToken: false, persistSession: false } });
  const { action, login, senha, uid, first, nome } = req.body || {};

  try {
    if (action === "status") {
      const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 1 });
      if (error) throw error;
      return res.status(200).json({ first: !data.users || data.users.length === 0 });
    }

    if (action === "save") {
      if (!login || !senha || senha.length < 6) {
        return res.status(400).json({ error: "Login obrigatório e senha com no mínimo 6 caracteres" });
      }
      const email = `${login.toLowerCase().trim()}@connecthype.app`;

      if (first) {
        const { data: existing } = await admin.auth.admin.listUsers({ page: 1, perPage: 1 });
        if (existing?.users?.length > 0) {
          return res.status(403).json({ error: "Já existe um administrador cadastrado" });
        }
        const { data: created, error: createErr } = await admin.auth.admin.createUser({
          email,
          password: senha,
          email_confirm: true
        });
        if (createErr) throw createErr;

        const { data: docs } = await admin.from("docs").select("id, data").eq("col", "users");
        const match = (docs || []).find(d => (d.data?.login || "").toLowerCase() === login.toLowerCase().trim());
        if (match) {
          await admin.from("docs").update({ data: { ...match.data, uid: created.user.id, nivel: "Admin" } }).eq("col", "users").eq("id", match.id);
          return res.status(200).json({ uid: created.user.id, adopted: true });
        }
        return res.status(200).json({ uid: created.user.id, adopted: false });
      }

      const authHeader = req.headers.authorization || "";
      const token = authHeader.replace("Bearer ", "");
      if (!token) return res.status(401).json({ error: "Não autenticado" });

      const { data: { user: caller }, error: authErr } = await admin.auth.getUser(token);
      if (authErr || !caller) return res.status(401).json({ error: "Sessão inválida" });

      const { data: callerDocs } = await admin.from("docs").select("data").eq("col", "users");
      const callerProfile = (callerDocs || []).find(d => d.data?.uid === caller.id);
      if (!callerProfile || (callerProfile.data?.nivel !== "Admin" && !(callerProfile.data?.perms || []).includes("usr"))) {
        return res.status(403).json({ error: "Sem permissão para gerenciar usuários" });
      }

      if (uid) {
        const { data: updated, error: updErr } = await admin.auth.admin.updateUserById(uid, { email, password: senha, email_confirm: true });
        if (updErr) throw updErr;
        return res.status(200).json({ uid: updated.user.id });
      } else {
        const { data: created, error: createErr } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
        if (createErr) throw createErr;
        return res.status(200).json({ uid: created.user.id });
      }
    }

    if (action === "delete") {
      const authHeader = req.headers.authorization || "";
      const token = authHeader.replace("Bearer ", "");
      const { data: { user: caller } } = await admin.auth.getUser(token);
      if (!caller) return res.status(401).json({ error: "Não autenticado" });

      const { data: callerDocs } = await admin.from("docs").select("data").eq("col", "users");
      const callerProfile = (callerDocs || []).find(d => d.data?.uid === caller.id);
      if (!callerProfile || (callerProfile.data?.nivel !== "Admin" && !(callerProfile.data?.perms || []).includes("usr"))) {
        return res.status(403).json({ error: "Sem permissão" });
      }

      if (uid) await admin.auth.admin.deleteUser(uid);
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Ação inválida" });
  } catch (e) {
    return res.status(500).json({ error: e.message || "Erro interno" });
  }
};
