// Connect Hype · /api/user
// Função serverless (CommonJS) da Vercel para criar, editar e excluir logins.
// Usa a chave service_role do Supabase, que fica só nas variáveis de ambiente da Vercel.
const { createClient } = require("@supabase/supabase-js");
const { randomUUID } = require("crypto");

const DOMINIO = "@connecthype.app";
const PERMS_ADMIN = ["rps_ver", "rps_add", "rps_mod", "fam_ver", "fam_edit", "loc_ver", "loc_edit", "prod_ver", "prod_edit", "dom_ver", "dom_edit", "lados_ver", "lados_edit", "srv_edit", "rel", "usr", "bkp", "aud"];

const emailDe = (login) => `${String(login || "").toLowerCase().trim()}${DOMINIO}`;
const loginValido = (login) => /^[a-z0-9._-]{2,30}$/.test(login);

function detalheDe(e) {
  if (!e) return null;
  return {
    message: e.message || String(e),
    code: e.code || null,
    status: e.status || null,
    hint: e.hint || null,
    details: e.details || null,
  };
}

function erro(res, status, mensagem, detalhe) {
  return res.status(status).json({ error: mensagem, detalhe: detalhe || null });
}

// Procura um usuário do Supabase Auth pelo e-mail (para reaproveitar logins que já existem)
async function acharAuthPorEmail(sb, email) {
  const porPagina = 200;
  for (let pagina = 1; pagina <= 25; pagina++) {
    const r = await sb.auth.admin.listUsers({ page: pagina, perPage: porPagina });
    if (r.error) throw r.error;
    const lista = (r.data && r.data.users) || [];
    const achado = lista.find((u) => (u.email || "").toLowerCase() === email.toLowerCase());
    if (achado) return achado;
    if (lista.length < porPagina) break;
  }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return erro(res, 405, "Método não permitido. Use POST.");
  }

  const url = process.env.SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) {
    return erro(
      res,
      500,
      "Variáveis de ambiente ausentes",
      "Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY na Vercel (Settings > Environment Variables) e faça um novo deploy."
    );
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return erro(res, 400, "JSON inválido no corpo da requisição.");
    }
  }
  body = body || {};

  const sb = createClient(url, chave, { auth: { persistSession: false, autoRefreshToken: false } });
  const action = body.action;

  try {
    // Quantos perfis já têm um login (uid) vinculado? Se nenhum, é o primeiro acesso.
    const conta = await sb
      .from("docs")
      .select("id", { count: "exact", head: true })
      .eq("col", "users")
      .not("data->>uid", "is", null);
    if (conta.error) {
      return erro(res, 500, "Falha ao consultar a tabela docs.", detalheDe(conta.error));
    }
    const semLogins = (conta.count || 0) === 0;

    if (action === "status") {
      return res.status(200).json({ first: semLogins });
    }

    if (action !== "save" && action !== "delete") {
      return erro(res, 400, "Ação inválida. Use status, save ou delete.");
    }

    // Valida o token Bearer do usuário logado e carrega o perfil dele na tabela docs
    const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
    let chamadorId = null;
    let perfilChamador = null;
    if (token) {
      const u = await sb.auth.getUser(token);
      if (u.error || !u.data || !u.data.user) {
        return erro(res, 401, "Sessão inválida ou expirada. Entre novamente.", detalheDe(u.error));
      }
      chamadorId = u.data.user.id;
      const p = await sb
        .from("docs")
        .select("id,data")
        .eq("col", "users")
        .eq("data->>uid", chamadorId)
        .limit(1);
      if (p.error) {
        return erro(res, 500, "Falha ao buscar o perfil do usuário logado.", detalheDe(p.error));
      }
      perfilChamador = p.data && p.data[0] ? p.data[0].data : null;
    }

    const chamadorAdmin = !!perfilChamador && perfilChamador.nivel === "Admin";
    // Permissões vindas do cargo (col = "cargos") somam com as permissões individuais do perfil
    let permsCargo = [];
    if (perfilChamador && perfilChamador.cargo) {
      const cg = await sb.from("docs").select("data").eq("col", "cargos").eq("id", perfilChamador.cargo).limit(1);
      if (!cg.error && cg.data && cg.data[0] && cg.data[0].data && Array.isArray(cg.data[0].data.perms)) {
        permsCargo = cg.data[0].data.perms;
      }
    }
    const chamadorUsr =
      !!perfilChamador &&
      ((Array.isArray(perfilChamador.perms) && perfilChamador.perms.includes("usr")) || permsCargo.includes("usr"));
    const permitido = chamadorAdmin || chamadorUsr;

    // Exceção única: enquanto nenhum perfil tem login vinculado, o primeiro acesso cria o administrador.
    const primeiroAcesso = action === "save" && body.first === true && semLogins;

    if (!permitido && !primeiroAcesso) {
      if (!token) return erro(res, 401, "Não autenticado. Faça login para continuar.");
      return erro(
        res,
        403,
        "Você não tem permissão para gerenciar usuários.",
        "É preciso ter nível Admin ou a permissão usr no seu perfil."
      );
    }

    // ---------------------------------------------------------------- SAVE
    if (action === "save") {
      const login = String(body.login || "").toLowerCase().trim();
      if (!loginValido(login)) {
        return erro(res, 400, "Login inválido.", "Use de 2 a 30 caracteres: letras minúsculas, números, ponto, hífen ou _.");
      }

      const senha = body.senha ? String(body.senha) : "";
      if (senha && senha.length < 6) {
        return erro(res, 400, "A senha precisa ter pelo menos 6 caracteres.");
      }

      let uid = body.uid || null;
      const email = emailDe(login);

      if (!uid && !senha) {
        return erro(res, 400, "Defina uma senha para criar este login.", "A senha precisa ter pelo menos 6 caracteres.");
      }

      if (uid) {
        const attrs = { email, email_confirm: true };
        if (senha) attrs.password = senha;
        const r = await sb.auth.admin.updateUserById(uid, attrs);
        if (r.error) {
          return erro(res, 400, "Não foi possível atualizar o usuário no Supabase Auth.", detalheDe(r.error));
        }
      } else {
        const r = await sb.auth.admin.createUser({ email, password: senha, email_confirm: true });
        if (r.error) {
          // Se o login já existe no Auth, reaproveita e atualiza a senha
          const jaExiste = await acharAuthPorEmail(sb, email).catch(() => null);
          if (!jaExiste) {
            return erro(res, 400, "Não foi possível criar o usuário no Supabase Auth.", detalheDe(r.error));
          }
          const atualiza = await sb.auth.admin.updateUserById(jaExiste.id, { password: senha, email_confirm: true });
          if (atualiza.error) {
            return erro(res, 400, "O login já existe e não foi possível atualizar a senha.", detalheDe(atualiza.error));
          }
          uid = jaExiste.id;
        } else {
          uid = r.data.user.id;
        }
      }

      // Perfil na tabela docs (col = "users"): salva se vier "perfil" no payload ou no primeiro acesso
      let docId = body.docId || null;
      let adopted = false;
      const perfilEnviado = body.perfil && typeof body.perfil === "object" ? { ...body.perfil } : null;

      if (perfilEnviado || primeiroAcesso) {
        delete perfilEnviado?.senha;
        delete perfilEnviado?.hash;

        if (perfilEnviado && perfilEnviado.nivel === "Admin" && !chamadorAdmin && !primeiroAcesso) {
          return erro(res, 403, "Só um Admin pode conceder o nível Admin.");
        }

        let existente = null;
        if (docId) {
          const r = await sb.from("docs").select("id,data").eq("col", "users").eq("id", docId).limit(1);
          if (r.error) return erro(res, 500, "Falha ao buscar o perfil.", detalheDe(r.error));
          existente = r.data && r.data[0] ? r.data[0] : null;
        }
        if (!existente) {
          const r = await sb.from("docs").select("id,data").eq("col", "users").eq("data->>uid", uid).limit(1);
          if (r.error) return erro(res, 500, "Falha ao buscar o perfil.", detalheDe(r.error));
          existente = r.data && r.data[0] ? r.data[0] : null;
        }
        if (!existente) {
          const r = await sb.from("docs").select("id,data").eq("col", "users").eq("data->>login", login).limit(1);
          if (r.error) return erro(res, 500, "Falha ao buscar o perfil.", detalheDe(r.error));
          existente = r.data && r.data[0] ? r.data[0] : null;
        }

        const base = existente ? existente.data || {} : {};
        const dados = { ...base, ...(perfilEnviado || {}), login, uid };
        if (!dados.nome) dados.nome = body.nome || login;
        if (primeiroAcesso) {
          dados.nivel = "Admin";
          dados.perms = PERMS_ADMIN;
        } else {
          if (!dados.nivel) dados.nivel = "Criador";
          if (!Array.isArray(dados.perms)) dados.perms = [];
        }

        docId = existente ? existente.id : docId || randomUUID();
        const grava = await sb.from("docs").upsert({ col: "users", id: docId, data: dados });
        if (grava.error) {
          return erro(res, 500, "O login foi salvo, mas o perfil não pôde ser gravado na tabela docs.", detalheDe(grava.error));
        }
        adopted = true;
      }

      return res.status(200).json({ uid, docId, adopted });
    }

    // -------------------------------------------------------------- DELETE
    if (action === "delete") {
      const uid = body.uid;
      if (!uid) return erro(res, 400, "Informe o uid do usuário que será excluído.");
      if (chamadorId && uid === chamadorId) {
        return erro(res, 400, "Você não pode excluir o próprio acesso.");
      }

      const r = await sb.auth.admin.deleteUser(uid);
      if (r.error && !/not.?found/i.test(r.error.message || "")) {
        return erro(res, 400, "Não foi possível excluir o usuário no Supabase Auth.", detalheDe(r.error));
      }

      if (body.removerPerfil !== false) {
        const d = await sb.from("docs").delete().eq("col", "users").eq("data->>uid", uid);
        if (d.error) {
          return erro(res, 500, "O login foi excluído, mas o perfil não pôde ser removido da tabela docs.", detalheDe(d.error));
        }
      }
      return res.status(200).json({ ok: true });
    }

    return erro(res, 400, "Ação inválida.");
  } catch (e) {
    return erro(res, 500, "Erro inesperado no servidor.", detalheDe(e));
  }
};
