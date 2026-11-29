// Função da Vercel: cria, atualiza e apaga logins. Usa a chave secreta do Supabase (nunca vai para o navegador).
const { createClient } = require("@supabase/supabase-js");
const email = (l) => `${l}@connecthype.app`;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido" });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  const { action, login, senha, uid, first, nome } = req.body || {};
  try {
    // ninguém consegue entrar ainda? (nenhum perfil com login criado)
    const { count } = await sb.from("docs").select("id", { count: "exact", head: true }).eq("col", "users").not("data->>uid", "is", null);
    const noLogins = (count || 0) === 0;
    if (action === "status") return res.json({ first: noLogins });

    let admin = false;
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    if (token) {
      const { data } = await sb.auth.getUser(token);
      if (data && data.user) {
        const { data: rows } = await sb.from("docs").select("data").eq("col", "users").eq("data->>uid", data.user.id).limit(1);
        const d = rows && rows[0] && rows[0].data;
        admin = !!d && (d.nivel === "Admin" || (d.perms || []).includes("usr"));
      }
    }
    const bootstrap = first && noLogins;
    if (!admin && !bootstrap) return res.status(403).json({ error: "Sem permissão" });

    if (action === "save") {
      if (!/^[a-z0-9._-]{2,30}$/.test(login || "")) return res.status(400).json({ error: "Login inválido (use letras minúsculas, números, . - _)" });
      if (!senha || senha.length < 6) return res.status(400).json({ error: "A senha precisa ter pelo menos 6 caracteres" });
      if (uid) {
        const { error } = await sb.auth.admin.updateUserById(uid, { email: email(login), password: senha });
        if (error) throw error;
        return res.json({ uid });
      }
      const { data, error } = await sb.auth.admin.createUser({ email: email(login), password: senha, email_confirm: true });
      if (error) throw error;
      let adopted = false;
      if (bootstrap) {
        // se esse login já existe como perfil importado, vira o administrador
        const { data: ex } = await sb.from("docs").select("id,data").eq("col", "users").eq("data->>login", login).limit(1);
        if (ex && ex[0]) {
          const perms = ["rps_ver", "rps_edit", "fam", "prod", "usr", "dom", "loc", "fam_ver", "prod_ver", "loc_ver"];
          await sb.from("docs").update({ data: { ...ex[0].data, uid: data.user.id, nivel: "Admin", perms } }).eq("col", "users").eq("id", ex[0].id);
          adopted = true;
        }
      }
      return res.json({ uid: data.user.id, adopted });
    }
    if (action === "delete" && uid) {
      const { error } = await sb.auth.admin.deleteUser(uid);
      if (error) throw error;
      return res.json({ ok: true });
    }
    return res.status(400).json({ error: "Ação inválida" });
  } catch (e) {
    return res.status(400).json({ error: e.message || "Erro" });
  }
};
