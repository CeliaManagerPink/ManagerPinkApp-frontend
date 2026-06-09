import { useState, useEffect, createContext, useContext } from "react";

const API_URL = "https://managerpinkapp-production.up.railway.app";

const api = {
  headers: () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token") || ""}` }),
  get: (path) => fetch(`${API_URL}${path}`, { headers: api.headers() }).then((r) => r.json()),
  post: (path, body) => fetch(`${API_URL}${path}`, { method: "POST", headers: api.headers(), body: JSON.stringify(body) }).then((r) => r.json()),
  put: (path, body) => fetch(`${API_URL}${path}`, { method: "PUT", headers: api.headers(), body: JSON.stringify(body) }).then((r) => r.json()),
  delete: (path) => fetch(`${API_URL}${path}`, { method: "DELETE", headers: api.headers() }).then((r) => r.json()),
};

const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');
:root {
  --bg: #0f0a0a; --surface: #1a1212; --card: #231818;
  --border: #3d2a2a; --rose: #e8627a; --rose-l: #f0909f;
  --gold: #d4a96a; --text: #f5e8e8; --muted: #a08080;
  --dim: #6a4f4f; --green: #6fcf97; --red: #eb5757; --blue: #56ccf2;
}
* { margin:0; padding:0; box-sizing:border-box; }
body { background:var(--bg); color:var(--text); font-family:'DM Sans',sans-serif; }
.app { display:flex; min-height:100vh; }
.sidebar { width:230px; background:var(--surface); border-right:1px solid var(--border); display:flex; flex-direction:column; position:fixed; height:100vh; z-index:10; }
.logo { padding:24px 20px 18px; border-bottom:1px solid var(--border); }
.logo-title { font-family:'Cormorant Garamond',serif; font-size:20px; font-weight:300; color:var(--gold); letter-spacing:1px; }
.logo-sub { font-size:9px; color:var(--dim); letter-spacing:3px; text-transform:uppercase; margin-top:2px; }
.nav { flex:1; padding:12px; overflow-y:auto; }
.nav-label { font-size:9px; letter-spacing:3px; text-transform:uppercase; color:var(--dim); padding:10px 10px 4px; }
.nav-item { display:flex; align-items:center; gap:9px; padding:9px 10px; border-radius:8px; cursor:pointer; color:var(--muted); font-size:13px; transition:all .2s; margin-bottom:1px; border:1px solid transparent; }
.nav-item:hover { background:var(--card); color:var(--text); }
.nav-item.active { background:linear-gradient(135deg,rgba(232,98,122,.15),rgba(212,169,106,.08)); color:var(--rose-l); border-color:rgba(232,98,122,.2); }
.sidebar-bottom { padding:14px; border-top:1px solid var(--border); }
.user-mini { display:flex; align-items:center; gap:9px; padding:9px; border-radius:8px; background:var(--card); }
.avatar { width:30px; height:30px; border-radius:50%; background:linear-gradient(135deg,var(--rose),var(--gold)); display:flex; align-items:center; justify-content:center; font-size:12px; color:#fff; font-weight:600; flex-shrink:0; }
.user-nm { font-size:12px; font-weight:500; }
.user-pl { font-size:10px; color:var(--dim); }
.main { flex:1; margin-left:230px; }
.topbar { background:var(--surface); border-bottom:1px solid var(--border); padding:0 24px; height:58px; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:5; }
.page-title { font-family:'Cormorant Garamond',serif; font-size:19px; font-weight:400; }
.topbar-right { display:flex; gap:8px; align-items:center; }
.content { padding:24px; }
.btn { padding:8px 16px; border-radius:8px; font-size:12.5px; font-family:'DM Sans',sans-serif; font-weight:500; cursor:pointer; border:none; transition:all .2s; }
.btn-primary { background:linear-gradient(135deg,var(--rose),#c94060); color:#fff; box-shadow:0 4px 14px rgba(232,98,122,.3); }
.btn-primary:hover { transform:translateY(-1px); }
.btn-primary:disabled { opacity:.5; cursor:default; transform:none; }
.btn-ghost { background:var(--card); color:var(--muted); border:1px solid var(--border); }
.btn-ghost:hover { color:var(--text); }
.btn-green { background:linear-gradient(135deg,var(--green),#27ae60); color:#0a1f10; font-weight:600; }
.btn-danger { background:rgba(235,87,87,.15); color:var(--red); border:1px solid rgba(235,87,87,.3); }
.stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:24px; }
.stat-card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:18px; position:relative; overflow:hidden; }
.stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; }
.stat-card.rose::before { background:linear-gradient(90deg,var(--rose),var(--gold)); }
.stat-card.green::before { background:linear-gradient(90deg,var(--green),#27ae60); }
.stat-card.blue::before { background:linear-gradient(90deg,var(--blue),#2f80ed); }
.stat-card.gold::before { background:linear-gradient(90deg,var(--gold),var(--rose)); }
.stat-label { font-size:10px; color:var(--dim); letter-spacing:1px; text-transform:uppercase; margin-bottom:8px; }
.stat-value { font-family:'Cormorant Garamond',serif; font-size:28px; font-weight:300; line-height:1; }
.stat-icon { position:absolute; top:14px; right:14px; font-size:20px; opacity:.35; }
.card { background:var(--card); border:1px solid var(--border); border-radius:12px; overflow:hidden; margin-bottom:18px; }
.card-header { padding:14px 18px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; gap:8px; }
.card-title { font-family:'Cormorant Garamond',serif; font-size:15px; font-weight:400; }
.card-body { padding:18px; }
table { width:100%; border-collapse:collapse; }
th { text-align:left; font-size:9.5px; letter-spacing:2px; text-transform:uppercase; color:var(--dim); padding:10px 14px; border-bottom:1px solid var(--border); font-weight:400; }
td { padding:11px 14px; font-size:12.5px; border-bottom:1px solid rgba(61,42,42,.4); }
tr:last-child td { border-bottom:none; }
tr:hover td { background:rgba(232,98,122,.03); }
.badge { display:inline-block; padding:2px 9px; border-radius:20px; font-size:10.5px; font-weight:500; }
.badge-green { background:rgba(111,207,151,.15); color:var(--green); }
.badge-red { background:rgba(235,87,87,.15); color:var(--red); }
.badge-gold { background:rgba(212,169,106,.15); color:var(--gold); }
.badge-blue { background:rgba(86,204,242,.15); color:var(--blue); }
.input-group { margin-bottom:12px; }
.input-label { font-size:10px; color:var(--dim); letter-spacing:1px; text-transform:uppercase; margin-bottom:5px; display:block; }
.input { width:100%; background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:9px 12px; color:var(--text); font-size:13px; font-family:'DM Sans',sans-serif; outline:none; transition:border-color .2s; }
.input:focus { border-color:var(--rose); }
select.input { cursor:pointer; }
.input-row { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.overlay { position:fixed; inset:0; background:rgba(0,0,0,.75); display:flex; align-items:center; justify-content:center; z-index:200; backdrop-filter:blur(4px); }
.modal { background:var(--card); border:1px solid var(--border); border-radius:14px; width:500px; max-width:95vw; max-height:90vh; overflow-y:auto; padding:26px; position:relative; }
.modal-title { font-family:'Cormorant Garamond',serif; font-size:20px; font-weight:400; margin-bottom:18px; }
.modal-close { position:absolute; top:18px; right:18px; background:var(--surface); border:1px solid var(--border); color:var(--muted); width:26px; height:26px; border-radius:50%; cursor:pointer; font-size:15px; display:flex; align-items:center; justify-content:center; }
.modal-actions { display:flex; gap:8px; margin-top:18px; }
.modal-actions .btn { flex:1; padding:10px; }
.toast { position:fixed; bottom:24px; right:24px; padding:12px 18px; border-radius:10px; font-size:13px; font-weight:500; z-index:999; animation:slideUp .3s ease; }
.toast-success { background:rgba(111,207,151,.15); border:1px solid rgba(111,207,151,.3); color:var(--green); }
.toast-error { background:rgba(235,87,87,.15); border:1px solid rgba(235,87,87,.3); color:var(--red); }
.loading { display:flex; align-items:center; justify-content:center; padding:40px; color:var(--dim); font-size:13px; gap:8px; }
.spinner { width:16px; height:16px; border:2px solid var(--border); border-top-color:var(--rose); border-radius:50%; animation:spin .6s linear infinite; }
.calc-box { background:var(--surface); border-radius:10px; padding:14px; margin-bottom:12px; }
.calc-row { display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:7px; }
.calc-row:last-child { margin-bottom:0; }
.calc-total { font-size:14px; font-weight:600; margin-top:8px; padding-top:8px; border-top:1px solid var(--border); }
.lucro-box { background:linear-gradient(135deg,rgba(111,207,151,.1),rgba(39,174,96,.05)); border:1px solid rgba(111,207,151,.2); border-radius:10px; padding:12px; text-align:center; }
.lucro-val { font-family:'Cormorant Garamond',serif; font-size:24px; color:var(--green); }
.alert { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; margin-bottom:8px; font-size:12.5px; }
.alert-warn { background:rgba(212,169,106,.1); border:1px solid rgba(212,169,106,.2); color:var(--gold); }
.alert-danger { background:rgba(235,87,87,.1); border:1px solid rgba(235,87,87,.2); color:var(--red); }
.empty { text-align:center; padding:40px 20px; color:var(--dim); }
.empty-icon { font-size:36px; margin-bottom:10px; }
.login-wrap { min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--bg); }
.login-box { background:var(--card); border:1px solid var(--border); border-radius:16px; width:400px; padding:36px; }
.login-logo { font-family:'Cormorant Garamond',serif; font-size:26px; color:var(--gold); margin-bottom:4px; }
.login-sub { font-size:11px; color:var(--dim); letter-spacing:2px; text-transform:uppercase; margin-bottom:28px; }
.login-tabs { display:flex; gap:4px; margin-bottom:20px; background:var(--surface); border-radius:9px; padding:4px; border:1px solid var(--border); }
.login-tab { flex:1; padding:7px; border-radius:6px; font-size:12.5px; cursor:pointer; text-align:center; color:var(--muted); transition:all .2s; border:none; background:transparent; font-family:'DM Sans',sans-serif; }
.login-tab.active { background:var(--card); color:var(--rose-l); border:1px solid var(--border); }
.prog { height:4px; background:var(--border); border-radius:2px; margin-top:5px; }
.prog-fill { height:100%; border-radius:2px; background:linear-gradient(90deg,var(--rose),var(--gold)); }
.g2 { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.venda-layout { display:grid; grid-template-columns:1fr 360px; gap:18px; }
@keyframes slideUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
@keyframes spin { to { transform:rotate(360deg); } }
@keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
.content { animation:fadeIn .25s ease; }
::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-track { background:transparent; } ::-webkit-scrollbar-thumb { background:var(--border); border-radius:2px; }
`;

function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg, tipo = "success") => { setToast({ msg, tipo }); setTimeout(() => setToast(null), 3000); };
  return { toast, show };
}

function useFetch(endpoint, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const refetch = () => {
    setLoading(true);
    api.get(endpoint).then((d) => { setData(d); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(refetch, deps);
  return { data, loading, refetch };
}

function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`toast toast-${toast.tipo}`}>{toast.msg}</div>;
}

function Loading() {
  return <div className="loading"><div className="spinner" /> Carregando...</div>;
}

function Modal({ title, onClose, children, actions }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-title">{title}</div>
        {children}
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

function Badge({ status, estoque, minimo }) {
  if (estoque !== undefined) {
    if (estoque <= 0) return <span className="badge badge-red">Zerado</span>;
    if (estoque <= minimo) return <span className="badge badge-gold">Baixo</span>;
    return <span className="badge badge-green">Normal</span>;
  }
  const map = { concluida: ["badge-green", "Concluída"], cancelada: ["badge-red", "Cancelada"], pendente: ["badge-gold", "Pendente"] };
  const [cls, label] = map[status] || ["badge-blue", status];
  return <span className={`badge ${cls}`}>{label}</span>;
}

// ============================================================
// COMPONENTE: ImportarNFe
// Adicionar no App.js junto com o ImportarPlanilha existente
// ============================================================

function ImportarNFe({ onToast, onClose, onSuccess }) {
  const [arquivo, setArquivo]     = useState(null);
  const [loading, setLoading]     = useState(false);
  const [preview, setPreview]     = useState(null);   // dados antes de confirmar
  const [resultado, setResultado] = useState(null);   // após confirmação

  const handleArquivo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      onToast('Use apenas arquivos PDF da NF-e', 'error');
      return;
    }
    setArquivo(file);
    setPreview(null);
    setResultado(null);
  };

  // PASSO 1: Fazer preview (ler o PDF sem salvar)
  const fazerPreview = async () => {
    if (!arquivo) return onToast('Selecione o PDF da NF-e', 'error');
    setLoading(true);
    const formData = new FormData();
    formData.append('arquivo', arquivo);
    formData.append('confirmar', 'false');
    try {
      const res = await fetch(`${API_URL}/importar/nfe`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.erro) return onToast(data.erro, 'error');
      setPreview(data);
    } catch {
      setLoading(false);
      onToast('Erro ao ler o PDF', 'error');
    }
  };

  // PASSO 2: Confirmar importação
  const confirmarImportacao = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append('arquivo', arquivo);
    formData.append('confirmar', 'true');
    formData.append('estoque_minimo', '3');
    try {
      const res = await fetch(`${API_URL}/importar/nfe`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.erro) return onToast(data.erro, 'error');
      setResultado(data);
      setPreview(null);
      if (data.importados > 0 || data.atualizados > 0) onSuccess?.();
    } catch {
      setLoading(false);
      onToast('Erro ao importar', 'error');
    }
  };

  const catCores = {
    'Maquiagem':   '#e8627a',
    'Skin Care':   '#56ccf2',
    'Perfumaria':  '#d4a96a',
    'Cabelo':      '#6fcf97',
    'Corpo':       '#bb6bd9',
    'Acessórios':  '#f2994a',
    'Outros':      '#6a4f4f',
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ width: 620, maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-title">📄 Importar Nota Fiscal Mary Kay</div>

        {/* PASSO 1: Selecionar arquivo */}
        {!preview && !resultado && (
          <>
            <div style={{ background: 'rgba(212,169,106,0.08)', border: '1px solid rgba(212,169,106,0.2)', borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 12.5, color: 'var(--gold)', lineHeight: 1.6 }}>
              <strong>📋 Como usar:</strong> Salve o PDF da NF-e que você recebe da Mary Kay e importe aqui. O sistema vai ler os produtos automaticamente, atualizar o estoque e registrar o preço de custo.
            </div>

            <label style={{ cursor: 'pointer', display: 'block' }}>
              <div style={{ border: `2px dashed ${arquivo ? 'var(--rose)' : 'var(--border)'}`, borderRadius: 10, padding: '28px 20px', textAlign: 'center', background: arquivo ? 'rgba(232,98,122,0.05)' : 'var(--surface)', marginBottom: 14, transition: 'all .2s' }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>📄</div>
                <div style={{ color: 'var(--text)', fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                  {arquivo ? arquivo.name : 'Clique para selecionar o PDF da NF-e'}
                </div>
                <div style={{ color: 'var(--dim)', fontSize: 12 }}>Apenas PDF · DANFE / NF-e Mary Kay</div>
              </div>
              <input type="file" accept=".pdf" onChange={handleArquivo} style={{ display: 'none' }} />
            </label>

            {arquivo && (
              <div style={{ background: 'rgba(232,98,122,0.1)', border: '1px solid rgba(232,98,122,0.2)', borderRadius: 8, padding: '9px 13px', fontSize: 13, color: 'var(--rose-l)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>✓</span><span>{arquivo.name} ({(arquivo.size / 1024).toFixed(0)}KB)</span>
              </div>
            )}

            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
              <button className="btn btn-primary" onClick={fazerPreview} disabled={loading || !arquivo}>
                {loading ? '⏳ Lendo NF-e...' : '🔍 Ler Nota Fiscal'}
              </button>
            </div>
          </>
        )}

        {/* PASSO 2: Preview dos produtos */}
        {preview && !resultado && (
          <>
            {/* Dados da NF */}
            <div style={{ background: 'var(--surface)', borderRadius: 10, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {[
                { label: 'NF-e Nº', val: preview.meta?.numero_nf || '—' },
                { label: 'Data', val: preview.meta?.data_emissao || '—' },
                { label: 'Fornecedor', val: preview.meta?.fornecedor || 'Mary Kay' },
                { label: 'Produtos lidos', val: `${preview.total}` },
              ].map((i, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: 9, color: 'var(--dim)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>{i.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{i.val}</div>
                </div>
              ))}
            </div>

            {/* Lista de produtos */}
            <div style={{ maxHeight: 320, overflowY: 'auto', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 14 }}>
              {preview.produtos.map((p, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 14px',
                  borderBottom: i < preview.produtos.length - 1 ? '1px solid rgba(61,42,42,0.4)' : 'none',
                  background: p.eh_amostra ? 'rgba(106,79,79,0.1)' : 'transparent',
                  opacity: p.eh_amostra ? 0.6 : 1,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: catCores[p.categoria] || '#6a4f4f', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.nome}
                      {p.eh_amostra && <span style={{ fontSize: 10, color: 'var(--dim)', marginLeft: 6 }}>(amostra — será ignorada)</span>}
                    </div>
                    <div style={{ fontSize: 10.5, color: 'var(--dim)', marginTop: 1 }}>
                      {p.codigo_marykay} · {p.categoria}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
                      Custo: <span style={{ color: 'var(--text)' }}>R$ {p.preco_custo.toFixed(2)}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--green)' }}>
                      Sugerido: R$ {p.preco_venda_sugerido.toFixed(2)} · {p.quantidade} un
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 11, color: 'var(--dim)', marginBottom: 12, padding: '8px 12px', background: 'var(--surface)', borderRadius: 8 }}>
              💡 <strong style={{ color: 'var(--gold)' }}>Produtos novos</strong> serão cadastrados com o preço de venda sugerido (2.2x o custo).
              <strong style={{ color: 'var(--blue)' }}> Produtos já cadastrados</strong> terão o estoque somado e o custo atualizado.
              Amostras e brindes são ignorados automaticamente.
            </div>

            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setPreview(null)}>← Voltar</button>
              <button className="btn btn-primary" onClick={confirmarImportacao} disabled={loading}>
                {loading ? '⏳ Importando...' : `✦ Confirmar — Importar ${preview.produtos.filter(p => !p.eh_amostra).length} produtos`}
              </button>
            </div>
          </>
        )}

        {/* PASSO 3: Resultado */}
        {resultado && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: 'var(--text)', marginBottom: 4 }}>
                NF-e Importada com Sucesso!
              </div>
              <div style={{ color: 'var(--dim)', fontSize: 13 }}>
                NF-e Nº {resultado.meta?.numero_nf} · {resultado.meta?.data_emissao}
              </div>
            </div>

            <div style={{ background: 'var(--surface)', borderRadius: 12, padding: 16, marginBottom: 14 }}>
              {[
                { label: '✅ Produtos novos cadastrados', val: resultado.importados, cor: 'var(--green)' },
                { label: '📦 Estoques atualizados', val: resultado.atualizados, cor: 'var(--blue)' },
                { label: '🎁 Amostras/brindes ignorados', val: resultado.amostras, cor: 'var(--dim)' },
              ].map((i, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: idx < 2 ? '1px solid rgba(61,42,42,0.4)' : 'none', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>{i.label}</span>
                  <span style={{ fontWeight: 700, color: i.cor, fontSize: 16 }}>{i.val}</span>
                </div>
              ))}
            </div>

            {resultado.erros?.length > 0 && (
              <div style={{ background: 'rgba(235,87,87,0.08)', borderRadius: 8, padding: 10, marginBottom: 12 }}>
                <div style={{ color: 'var(--red)', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Avisos:</div>
                {resultado.erros.map((e, i) => <div key={i} style={{ fontSize: 11, color: 'var(--red)', marginBottom: 3 }}>• {e}</div>)}
              </div>
            )}

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={onClose}>
              ✓ Ver Estoque Atualizado
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// COMO INTEGRAR NO App.js
// ============================================================
/*
1. Cole a função ImportarNFe acima junto com ImportarPlanilha no App.js

2. No componente Estoque, adicione o estado:
   const [modalNFe, setModalNFe] = useState(false);

3. No card-header do Estoque, adicione o botão ao lado do existente:
   <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModalNFe(true)}>
     📄 Importar NF-e
   </button>

4. No return do Estoque, adicione o modal:
   {modalNFe && (
     <ImportarNFe
       onToast={onToast}
       onClose={() => setModalNFe(false)}
       onSuccess={refetch}
     />
   )}

5. No server.js, SUBSTITUIR a linha do importar pelo novo:
   // Remover: app.use('/importar', require('./routes/importar'));
   // Adicionar: app.use('/importar', require('./routes/importar_nfe'));
*/

// ============================================================
// IMPORTAR PLANILHA
// ============================================================
function ImportarPlanilha({ onToast, onClose, onSuccess }) {
  const [arquivo, setArquivo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);

  const handleArquivo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".xls")) {
      onToast("Use apenas arquivos .xlsx ou .xls", "error");
      return;
    }
    setArquivo(file);
    setResultado(null);
  };

  const importar = async () => {
    if (!arquivo) return onToast("Selecione um arquivo primeiro", "error");
    setLoading(true);
    const formData = new FormData();
    formData.append("arquivo", arquivo);
    try {
      const res = await fetch(`${API_URL}/importar/planilha`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.erro) return onToast(data.erro, "error");
      setResultado(data);
      if (data.importados > 0) onSuccess?.();
    } catch (e) {
      setLoading(false);
      onToast("Erro ao enviar arquivo", "error");
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ width: 520 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-title">📥 Importar Produtos por Planilha</div>

        <label style={{ cursor: "pointer", display: "block" }}>
          <div style={{ border: `2px dashed ${arquivo ? "var(--rose)" : "var(--border)"}`, borderRadius: 10, padding: "28px 20px", textAlign: "center", background: arquivo ? "rgba(232,98,122,0.05)" : "var(--surface)", marginBottom: 14, transition: "all .2s" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📊</div>
            <div style={{ color: "var(--text)", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
              {arquivo ? arquivo.name : "Clique para selecionar a planilha"}
            </div>
            <div style={{ color: "var(--dim)", fontSize: 12 }}>Formatos aceitos: .xlsx · Máximo: 5MB</div>
          </div>
          <input type="file" accept=".xlsx,.xls" onChange={handleArquivo} style={{ display: "none" }} />
        </label>

        {arquivo && (
          <div style={{ background: "rgba(232,98,122,0.1)", border: "1px solid rgba(232,98,122,0.2)", borderRadius: 8, padding: "9px 13px", fontSize: 13, color: "var(--rose-l)", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <span>✓</span><span>{arquivo.name} ({(arquivo.size / 1024).toFixed(0)}KB)</span>
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={importar} disabled={loading || !arquivo}>
            {loading ? "⏳ Importando..." : "✦ Importar Produtos"}
          </button>
        </div>

        <div style={{ fontSize: 11, color: "var(--dim)", textAlign: "center", marginTop: 10 }}>
          💡 Baixe a planilha modelo gerada aqui na conversa para usar como base.
        </div>

        {resultado && (
          <div style={{ background: "rgba(111,207,151,0.08)", border: "1px solid rgba(111,207,151,0.2)", borderRadius: 10, padding: 16, marginTop: 16 }}>
            <div style={{ color: "var(--green)", fontWeight: 600, fontSize: 14, marginBottom: 10 }}>{resultado.mensagem}</div>
            {[
              { label: "Total na planilha", val: resultado.total + " produtos", cor: "var(--text)" },
              { label: "✅ Importados", val: resultado.importados, cor: "var(--green)" },
              { label: "⏭ Ignorados (já existiam)", val: resultado.ignorados, cor: "var(--gold)" },
            ].map((i, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 6 }}>
                <span style={{ color: "var(--muted)" }}>{i.label}</span>
                <span style={{ color: i.cor, fontWeight: 700 }}>{i.val}</span>
              </div>
            ))}
            {resultado.erros?.length > 0 && (
              <div style={{ background: "rgba(235,87,87,0.08)", borderRadius: 8, padding: 10, marginTop: 8 }}>
                <div style={{ color: "var(--red)", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Avisos:</div>
                {resultado.erros.slice(0, 5).map((e, i) => (
                  <div key={i} style={{ fontSize: 11, color: "var(--red)", marginBottom: 3 }}>• {e}</div>
                ))}
              </div>
            )}
            {resultado.importados > 0 && (
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 12 }} onClick={onClose}>
                ✓ Concluído — Ver Produtos
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// LOGIN
// ============================================================
function Login({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ email: "", senha: "", nome: "", empresa_nome: "" });
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const { toast, show } = useToast();
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleLogin = async () => {
    setLoading(true); setErro("");
    const res = await api.post("/auth/login", { email: form.email, senha: form.senha });
    setLoading(false);
    if (res.erro) return setErro(res.erro);
    localStorage.setItem("token", res.token);
    localStorage.setItem("usuario", JSON.stringify(res.usuario));
    onLogin(res.usuario);
  };

  const handleCadastro = async () => {
    setLoading(true); setErro("");
    const res = await api.post("/auth/cadastro", form);
    setLoading(false);
    if (res.erro) return setErro(res.erro);
    show("Conta criada! Faça login."); setTab("login");
  };

  return (
    <>
      <style>{css}</style>
      <Toast toast={toast} />
      <div className="login-wrap">
        <div className="login-box">
          <div className="login-logo">🌸 Glamour Manager</div>
          <div className="login-sub">Beauty System</div>
          <div className="login-tabs">
            {["login", "cadastro"].map((t) => (
              <button key={t} className={`login-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
                {t === "login" ? "Entrar" : "Criar Conta"}
              </button>
            ))}
          </div>
          {tab === "cadastro" && (
            <>
              <div className="input-group"><label className="input-label">Nome da Empresa</label><input className="input" placeholder="Ex: Studio Beleza" value={form.empresa_nome} onChange={set("empresa_nome")} /></div>
              <div className="input-group"><label className="input-label">Seu Nome</label><input className="input" placeholder="Nome completo" value={form.nome} onChange={set("nome")} /></div>
            </>
          )}
          <div className="input-group"><label className="input-label">E-mail</label><input className="input" type="email" placeholder="seu@email.com" value={form.email} onChange={set("email")} /></div>
          <div className="input-group"><label className="input-label">Senha</label><input className="input" type="password" placeholder="••••••••" value={form.senha} onChange={set("senha")} /></div>
          {erro && <div style={{ color: "var(--red)", fontSize: 12, marginBottom: 12 }}>{erro}</div>}
          <button className="btn btn-primary" style={{ width: "100%", padding: 11, marginTop: 4 }} disabled={loading} onClick={tab === "login" ? handleLogin : handleCadastro}>
            {loading ? "Aguarde..." : tab === "login" ? "Entrar" : "Criar Conta Grátis"}
          </button>
        </div>
      </div>
    </>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function Dashboard() {
  const { data, loading } = useFetch("/dashboard");
  if (loading) return <Loading />;
  const d = data || {};
  const fmt = (v) => `R$ ${Number(v || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
  return (
    <div>
      <div className="stat-grid">
        {[
          { label: "Faturamento do Mês", value: fmt(d.faturamento), icon: "◎", cls: "rose" },
          { label: "Lucro Líquido", value: fmt(d.lucro), icon: "◈", cls: "green" },
          { label: "Clientes Ativos", value: d.total_clientes || 0, icon: "◉", cls: "blue" },
          { label: "Itens em Estoque", value: d.total_itens || 0, icon: "◫", cls: "gold" },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>
      {d.alertas_estoque?.length > 0 && (
        <div className="card">
          <div className="card-header"><span className="card-title">⚠️ Alertas de Estoque</span></div>
          <div className="card-body">
            {d.alertas_estoque.map((a, i) => (
              <div key={i} className={`alert ${a.estoque_atual <= 0 ? "alert-danger" : "alert-warn"}`}>
                <span>{a.estoque_atual <= 0 ? "🔴" : "🟡"}</span>
                <div>
                  <div style={{ fontWeight: 500 }}>{a.nome}</div>
                  <div style={{ fontSize: 11, marginTop: 2 }}>{a.estoque_atual <= 0 ? "Zerado!" : `${a.estoque_atual} un (mín: ${a.estoque_minimo})`}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{ textAlign: "center", padding: "30px 0", color: "var(--dim)", fontSize: 13 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
        Gráficos disponíveis após os primeiros registros de vendas.
      </div>
    </div>
  );
}

// ============================================================
// ESTOQUE
// ============================================================
function Estoque({ onToast }) {
  const { data: produtos, loading, refetch } = useFetch("/produtos");
  const { data: categorias } = useFetch("/categorias");
  const [modal, setModal] = useState(null);
  const [modalImport, setModalImport] = useState(false);
  const [modalNFe, setModalNFe] = useState(false);
  const [form, setForm] = useState({ nome: "", marca: "", categoria_id: "", preco_custo: "", preco_venda: "", estoque_atual: "", estoque_minimo: 5 });
  const [salvando, setSalvando] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const salvarProduto = async () => {
    setSalvando(true);
    const res = modal.id ? await api.put(`/produtos/${modal.id}`, form) : await api.post("/produtos", form);
    setSalvando(false);
    if (res.erro) return onToast(res.erro, "error");
    onToast(modal.id ? "Produto atualizado!" : "Produto cadastrado!");
    setModal(null); refetch();
  };

  const abrirEditar = (p) => {
    setForm({ nome: p.nome, marca: p.marca || "", categoria_id: p.categoria_id || "", preco_custo: p.preco_custo, preco_venda: p.preco_venda, estoque_atual: p.estoque_atual, estoque_minimo: p.estoque_minimo });
    setModal({ id: p.id });
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <span className="card-title">Lista de Produtos</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModalImport(true)}>
              📥 Importar Planilha
            </button>
            <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModalNFe(true)}>
               📄 Importar NF-e
            </button>
            <button className="btn btn-primary" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModal({})}>
              + Novo Produto
            </button>
          </div>
        </div>
        {!produtos?.length ? (
          <div className="empty"><div className="empty-icon">📦</div>Nenhum produto cadastrado ainda.</div>
        ) : (
          <table>
            <thead>
              <tr><th>Produto</th><th>Categoria</th><th>Custo</th><th>Venda</th><th>Margem</th><th>Estoque</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {produtos.map((p) => {
                const margem = p.preco_venda > 0 ? (((p.preco_venda - p.preco_custo) / p.preco_venda) * 100).toFixed(0) : 0;
                return (
                  <tr key={p.id}>
                    <td><div style={{ fontWeight: 500 }}>{p.nome}</div>{p.marca && <div style={{ fontSize: 11, color: "var(--dim)" }}>{p.marca}</div>}</td>
                    <td>{p.categoria_nome ? <span className="badge badge-blue">{p.categoria_icone} {p.categoria_nome}</span> : "—"}</td>
                    <td style={{ color: "var(--muted)" }}>R$ {Number(p.preco_custo).toFixed(2)}</td>
                    <td style={{ color: "var(--rose-l)", fontWeight: 500 }}>R$ {Number(p.preco_venda).toFixed(2)}</td>
                    <td style={{ color: "var(--green)" }}>{margem}%</td>
                    <td>{p.estoque_atual} un</td>
                    <td><Badge estoque={p.estoque_atual} minimo={p.estoque_minimo} /></td>
                    <td><button className="btn btn-ghost" style={{ padding: "4px 10px", fontSize: 11 }} onClick={() => abrirEditar(p)}>Editar</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {modal !== null && (
        <Modal title={modal.id ? "Editar Produto" : "Novo Produto"} onClose={() => setModal(null)}
          actions={<>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
            <button className="btn btn-primary" onClick={salvarProduto} disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</button>
          </>}>
          <div className="input-group"><label className="input-label">Nome do Produto</label><input className="input" value={form.nome} onChange={set("nome")} placeholder="Ex: Shampoo Hidratante" /></div>
          <div className="input-row">
            <div className="input-group"><label className="input-label">Marca</label><input className="input" value={form.marca} onChange={set("marca")} placeholder="Ex: Mary Kay" /></div>
            <div className="input-group"><label className="input-label">Categoria</label>
              <select className="input" value={form.categoria_id} onChange={set("categoria_id")}>
                <option value="">Sem categoria</option>
                {(categorias || []).map((c) => <option key={c.id} value={c.id}>{c.icone} {c.nome}</option>)}
              </select>
            </div>
          </div>
          <div className="input-row">
            <div className="input-group"><label className="input-label">Preço de Custo (R$)</label><input className="input" type="number" value={form.preco_custo} onChange={set("preco_custo")} placeholder="0.00" /></div>
            <div className="input-group"><label className="input-label">Preço de Venda (R$)</label><input className="input" type="number" value={form.preco_venda} onChange={set("preco_venda")} placeholder="0.00" /></div>
          </div>
          <div className="input-row">
            <div className="input-group"><label className="input-label">Estoque Atual</label><input className="input" type="number" value={form.estoque_atual} onChange={set("estoque_atual")} placeholder="0" /></div>
            <div className="input-group"><label className="input-label">Estoque Mínimo</label><input className="input" type="number" value={form.estoque_minimo} onChange={set("estoque_minimo")} placeholder="5" /></div>
          </div>
          {form.preco_custo && form.preco_venda && (
            <div className="lucro-box" style={{ marginTop: 12 }}>
              <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 4 }}>MARGEM DE LUCRO</div>
              <div className="lucro-val">{(((form.preco_venda - form.preco_custo) / form.preco_venda) * 100).toFixed(1)}%</div>
              <div style={{ fontSize: 11, color: "var(--green)", opacity: .8 }}>Lucro unitário: R$ {(form.preco_venda - form.preco_custo).toFixed(2)}</div>
            </div>
          )}
        </Modal>
      )}

      {modalImport && (
        <ImportarPlanilha
          onToast={onToast}
          onClose={() => setModalImport(false)}
          onSuccess={refetch}
        />
      )}
{modalNFe && (
  <ImportarNFe
    onToast={onToast}
    onClose={() => setModalNFe(false)}
    onSuccess={refetch}
  />
)}
    </div>
  );
}

// ============================================================
// NOVA VENDA
// ============================================================
function NovaVenda({ onToast }) {
  const { data: produtos } = useFetch("/produtos");
  const { data: clientes } = useFetch("/clientes");
  const [carrinho, setCarrinho] = useState([]);
  const [desconto, setDesconto] = useState(0);
  const [clienteId, setClienteId] = useState("");
  const [pagamento, setPagamento] = useState("pix");
  const [salvando, setSalvando] = useState(false);

  const addItem = (p) => setCarrinho((c) => {
    const ex = c.find((x) => x.id === p.id);
    if (ex) return c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x);
    return [...c, { ...p, qty: 1 }];
  });
  const remItem = (id) => setCarrinho((c) => c.filter((x) => x.id !== id));

  const subtotal = carrinho.reduce((s, i) => s + Number(i.preco_venda) * i.qty, 0);
  const descontoVal = subtotal * (desconto / 100);
  const total = subtotal - descontoVal;
  const custo = carrinho.reduce((s, i) => s + Number(i.preco_custo) * i.qty, 0);
  const lucro = total - custo;
  const margem = total > 0 ? ((lucro / total) * 100).toFixed(1) : 0;
  const fmt = (v) => `R$ ${Number(v).toFixed(2)}`;

  const finalizar = async () => {
    setSalvando(true);
    const res = await api.post("/vendas", { cliente_id: clienteId || null, desconto_pct: desconto, forma_pagamento: pagamento, itens: carrinho.map((i) => ({ produto_id: i.id, quantidade: i.qty })) });
    setSalvando(false);
    if (res.erro) return onToast(res.erro, "error");
    onToast("Venda registrada com sucesso!");
    setCarrinho([]); setDesconto(0); setClienteId("");
  };

  return (
    <div className="venda-layout">
      <div>
        <div className="card">
          <div className="card-header"><span className="card-title">Produtos</span></div>
          {!produtos?.length
            ? <div className="empty"><div className="empty-icon">📦</div>Cadastre produtos primeiro.</div>
            : <table>
                <thead><tr><th>Produto</th><th>Preço</th><th>Estoque</th><th></th></tr></thead>
                <tbody>
                  {produtos.map((p) => (
                    <tr key={p.id}>
                      <td><div style={{ fontWeight: 500 }}>{p.nome}</div><div style={{ fontSize: 11, color: "var(--dim)" }}>{p.marca}</div></td>
                      <td style={{ color: "var(--rose-l)", fontWeight: 500 }}>{fmt(p.preco_venda)}</td>
                      <td>{p.estoque_atual} un</td>
                      <td><button className="btn btn-primary" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => addItem(p)} disabled={p.estoque_atual <= 0}>{p.estoque_atual <= 0 ? "Sem estoque" : "+ Add"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
          }
        </div>
      </div>
      <div>
        <div className="card" style={{ position: "sticky", top: 70 }}>
          <div className="card-header"><span className="card-title">Carrinho</span></div>
          <div className="card-body">
            {carrinho.length === 0
              ? <div className="empty" style={{ padding: "24px 0" }}><div className="empty-icon">🛒</div>Carrinho vazio</div>
              : <>
                  {carrinho.map((i) => (
                    <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, fontSize: 12.5 }}>
                      <div><div style={{ fontWeight: 500 }}>{i.nome}</div><div style={{ fontSize: 11, color: "var(--dim)" }}>x{i.qty} × {fmt(i.preco_venda)}</div></div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ color: "var(--rose-l)" }}>{fmt(i.preco_venda * i.qty)}</span>
                        <button onClick={() => remItem(i.id)} style={{ background: "none", border: "none", color: "var(--dim)", cursor: "pointer", fontSize: 18 }}>×</button>
                      </div>
                    </div>
                  ))}
                  <div style={{ height: 1, background: "var(--border)", margin: "12px 0" }} />
                  <div className="input-group">
                    <label className="input-label">Cliente (opcional)</label>
                    <select className="input" value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
                      <option value="">Sem cadastro</option>
                      {(clientes || []).map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                    </select>
                  </div>
                  <div className="input-row">
                    <div className="input-group"><label className="input-label">Desconto %</label><input className="input" type="number" value={desconto} onChange={(e) => setDesconto(Number(e.target.value))} min="0" max="100" /></div>
                    <div className="input-group"><label className="input-label">Pagamento</label>
                      <select className="input" value={pagamento} onChange={(e) => setPagamento(e.target.value)}>
                        {["pix", "dinheiro", "cartao_credito", "cartao_debito"].map((p) => <option key={p} value={p}>{p.replace("_", " ")}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="calc-box">
                    <div className="calc-row"><span style={{ color: "var(--muted)" }}>Subtotal</span><span>{fmt(subtotal)}</span></div>
                    {desconto > 0 && <div className="calc-row"><span style={{ color: "var(--muted)" }}>Desconto {desconto}%</span><span style={{ color: "var(--red)" }}>− {fmt(descontoVal)}</span></div>}
                    <div className="calc-row calc-total"><span>Total</span><span style={{ color: "var(--green)" }}>{fmt(total)}</span></div>
                  </div>
                  <div className="lucro-box" style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 9, color: "var(--dim)", letterSpacing: 2, marginBottom: 3 }}>LUCRO DESTA VENDA</div>
                    <div className="lucro-val">{fmt(lucro)}</div>
                    <div style={{ fontSize: 11, color: "var(--green)", opacity: .8 }}>Margem: {margem}%</div>
                  </div>
                  <button className="btn btn-primary" style={{ width: "100%", padding: 11 }} onClick={finalizar} disabled={salvando}>
                    {salvando ? "Registrando..." : "✓ Finalizar Venda"}
                  </button>
                </>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CLIENTES
// ============================================================
function Clientes({ onToast }) {
  const { data: clientes, loading, refetch } = useFetch("/clientes");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ nome: "", telefone: "", whatsapp: "", email: "", data_nascimento: "", observacoes: "" });
  const [salvando, setSalvando] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const salvar = async () => {
    setSalvando(true);
    const res = await api.post("/clientes", form);
    setSalvando(false);
    if (res.erro) return onToast(res.erro, "error");
    onToast("Cliente cadastrado!"); setModal(false); refetch();
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="card">
        {!clientes?.length
          ? <div className="empty"><div className="empty-icon">👤</div>Nenhum cliente cadastrado ainda.</div>
          : <table>
              <thead><tr><th>Nome</th><th>Telefone</th><th>Compras</th><th>Total Gasto</th><th>Status</th></tr></thead>
              <tbody>
                {clientes.map((c) => (
                  <tr key={c.id}>
                    <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{c.nome[0]}</div><span style={{ fontWeight: 500 }}>{c.nome}</span></div></td>
                    <td style={{ color: "var(--muted)" }}>{c.whatsapp || c.telefone || "—"}</td>
                    <td>{c.total_compras} compras</td>
                    <td style={{ color: "var(--rose-l)", fontWeight: 500 }}>R$ {Number(c.total_gasto).toFixed(2)}</td>
                    <td><span className={`badge ${c.vip ? "badge-gold" : "badge-blue"}`}>{c.vip ? "⭐ VIP" : "Regular"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
        }
      </div>
      {modal && (
        <Modal title="Novo Cliente" onClose={() => setModal(false)}
          actions={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={salvar} disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</button></>}>
          <div className="input-group"><label className="input-label">Nome Completo</label><input className="input" value={form.nome} onChange={set("nome")} placeholder="Nome do cliente" /></div>
          <div className="input-row">
            <div className="input-group"><label className="input-label">Telefone</label><input className="input" value={form.telefone} onChange={set("telefone")} placeholder="(11) 9999-9999" /></div>
            <div className="input-group"><label className="input-label">WhatsApp</label><input className="input" value={form.whatsapp} onChange={set("whatsapp")} placeholder="(11) 9999-9999" /></div>
          </div>
          <div className="input-row">
            <div className="input-group"><label className="input-label">E-mail</label><input className="input" type="email" value={form.email} onChange={set("email")} placeholder="email@exemplo.com" /></div>
            <div className="input-group"><label className="input-label">Nascimento</label><input className="input" type="date" value={form.data_nascimento} onChange={set("data_nascimento")} /></div>
          </div>
          <div className="input-group"><label className="input-label">Observações</label><input className="input" value={form.observacoes} onChange={set("observacoes")} placeholder="Alergias, preferências..." /></div>
        </Modal>
      )}
      <button className="btn btn-primary" style={{ position: "fixed", bottom: 24, right: 24, padding: "11px 20px" }} onClick={() => setModal(true)}>+ Novo Cliente</button>
    </div>
  );
}

// ============================================================
// GLAMOUR MANAGER — Módulo de Trocas entre Consultoras
// Adicionar no App.jsx como nova página
// ============================================================

// Adicionar no array nav do App.jsx:
// { id: "trocas", icon: "⇄", label: "Trocas" }

// Adicionar no objeto pages do App.jsx:
// trocas: <Trocas onToast={show} />

// Adicionar no objeto titles do App.jsx:
// trocas: "Trocas entre Consultoras"

// ============================================================
// ESTILOS ADICIONAIS — colar dentro da const css do App.jsx
// ============================================================
const cssExtra = `
.trocas-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:24px; }
.troca-stat { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:16px; position:relative; overflow:hidden; }
.troca-stat::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; }
.troca-stat.rose::before { background:linear-gradient(90deg,var(--rose),var(--gold)); }
.troca-stat.gold::before { background:linear-gradient(90deg,var(--gold),var(--rose)); }
.troca-stat.blue::before { background:linear-gradient(90deg,var(--blue),#2f80ed); }
.troca-stat.red::before { background:linear-gradient(90deg,var(--red),#c0392b); }
.troca-tipo { display:inline-block; padding:2px 10px; border-radius:20px; font-size:10.5px; font-weight:600; }
.tipo-troca { background:rgba(86,204,242,.15); color:var(--blue); }
.tipo-emprestimo { background:rgba(212,169,106,.15); color:var(--gold); }
.tipo-venda { background:rgba(111,207,151,.15); color:var(--green); }
.direcao-enviou { background:rgba(232,98,122,.15); color:var(--rose-l); }
.direcao-recebeu { background:rgba(187,107,217,.15); color:#bb6bd9; }
.troca-card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:16px; margin-bottom:10px; transition:border-color .2s; }
.troca-card:hover { border-color:rgba(232,98,122,.3); }
.troca-card.atrasada { border-color:rgba(235,87,87,.3); background:rgba(235,87,87,.03); }
.tabs-trocas { display:flex; gap:4px; margin-bottom:18px; background:var(--card); border-radius:10px; padding:4px; border:1px solid var(--border); }
.tab-troca { flex:1; padding:7px; border-radius:7px; font-size:12.5px; cursor:pointer; text-align:center; color:var(--muted); border:none; background:transparent; font-family:'DM Sans',sans-serif; transition:all .2s; }
.tab-troca.active { background:var(--surface); color:var(--rose-l); border:1px solid var(--border); }
.link-box { background:rgba(86,204,242,.08); border:1px solid rgba(86,204,242,.2); border-radius:10px; padding:14px; margin-top:14px; }
.link-url { font-size:11px; color:var(--blue); word-break:break-all; margin-bottom:8px; }
`;

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================
function Trocas({ onToast }) {
  const [aba, setAba]                   = useState('trocas');
  const [modalTroca, setModalTroca]     = useState(false);
  const [modalConsultora, setModalConsultora] = useState(false);
  const [modalConvite, setModalConvite] = useState(null);
  const [linkGerado, setLinkGerado]     = useState(null);
  const [salvando, setSalvando]         = useState(false);
  const [filtroStatus, setFiltroStatus] = useState('abertas');

  const { data: trocasData, refetch: refetchTrocas } = useFetch('/trocas');
  const trocas = Array.isArray(trocasData) ? trocasData : [];
  const { data: consultoras,refetch: refetchConsultoras } = useFetch('/trocas/consultoras');
  const { data: resumo }                                   = useFetch('/trocas/resumo');
  const { data: produtos }                                 = useFetch('/produtos');

  // Form troca
  const [formTroca, setFormTroca] = useState({
    consultora_id: '', tipo: 'troca', direcao: 'enviou',
    observacoes: '', data_combinada: '',
    itens_saida: [], itens_entrada: [],
    valor_total: '', desconto: '',
  });

  // Form consultora
  const [formConsultora, setFormConsultora] = useState({
    nome: '', telefone: '', whatsapp: '', email: '', cidade: '', observacoes: '',
  });

  const setT = k => v => setFormTroca(f => ({ ...f, [k]: v }));
  const setC = k => e => setFormConsultora(f => ({ ...f, [k]: e.target.value }));

  const addItemSaida = () => setFormTroca(f => ({
    ...f, itens_saida: [...f.itens_saida, { produto_id: '', quantidade: 1, preco_unitario: 0 }]
  }));

  const addItemEntrada = () => setFormTroca(f => ({
    ...f, itens_entrada: [...f.itens_entrada, { produto_id: '', quantidade: 1, preco_unitario: 0 }]
  }));

  const setItemSaida = (i, k, v) => setFormTroca(f => {
    const itens = [...f.itens_saida];
    itens[i] = { ...itens[i], [k]: v };
    return { ...f, itens_saida: itens };
  });

  const setItemEntrada = (i, k, v) => setFormTroca(f => {
    const itens = [...f.itens_entrada];
    itens[i] = { ...itens[i], [k]: v };
    return { ...f, itens_entrada: itens };
  });

  const salvarConsultora = async () => {
    if (!formConsultora.nome) return onToast('Nome é obrigatório', 'error');
    setSalvando(true);
    const res = await api.post('/trocas/consultoras', formConsultora);
    setSalvando(false);
    if (res.erro) return onToast(res.erro, 'error');
    onToast('Consultora cadastrada!');
    setModalConsultora(false);
    setFormConsultora({ nome: '', telefone: '', whatsapp: '', email: '', cidade: '', observacoes: '' });
    refetchConsultoras();
  };

  const salvarTroca = async () => {
    if (!formTroca.consultora_id) return onToast('Selecione uma consultora', 'error');
    if (!formTroca.itens_saida.length && !formTroca.itens_entrada.length)
      return onToast('Adicione pelo menos um produto', 'error');

    setSalvando(true);
    const res = await api.post('/trocas', formTroca);
    setSalvando(false);
    if (res.erro) return onToast(res.erro, 'error');
    onToast('Troca registrada!');
    setModalTroca(false);
    setFormTroca({ consultora_id: '', tipo: 'troca', direcao: 'enviou', observacoes: '', data_combinada: '', itens_saida: [], itens_entrada: [], valor_total: '', desconto: '' });
    refetchTrocas();
  };

  const confirmar = async (id) => {
    const res = await api.post(`/trocas/${id}/confirmar`, {});
    if (res.erro) return onToast(res.erro, 'error');
    onToast('Troca confirmada! Estoque atualizado.');
    refetchTrocas();
  };

  const concluir = async (id) => {
    const res = await api.post(`/trocas/${id}/concluir`, {});
    if (res.erro) return onToast(res.erro, 'error');
    onToast('Concluído com sucesso!');
    refetchTrocas();
  };

  const cancelar = async (id) => {
    const res = await api.post(`/trocas/${id}/cancelar`, {});
    if (res.erro) return onToast(res.erro, 'error');
    onToast('Troca cancelada.');
    refetchTrocas();
  };

  const gerarConvite = async (id, email) => {
    const res = await api.post(`/trocas/${id}/convidar`, { email_destino: email });
    if (res.erro) return onToast(res.erro, 'error');
    setLinkGerado(res);
    setModalConvite(null);
  };

  const trocasFiltradas = (trocas || []).filter(t => {
    if (filtroStatus === 'abertas')    return ['pendente','confirmada'].includes(t.status);
    if (filtroStatus === 'concluidas') return t.status === 'concluida';
    if (filtroStatus === 'todas')      return true;
    return true;
  });

  const r = resumo || {};
  const fmtData = d => d ? new Date(d).toLocaleDateString('pt-BR') : '—';

  const tipoLabel = { troca: '⇄ Troca', emprestimo: '⟳ Empréstimo', venda: '$ Venda' };
  const tipoClass = { troca: 'tipo-troca', emprestimo: 'tipo-emprestimo', venda: '' };
  const statusLabel = { pendente: 'Pendente', confirmada: 'Confirmada', concluida: 'Concluída', cancelada: 'Cancelada' };
  const statusClass = { pendente: 'badge-gold', confirmada: 'badge-blue', concluida: 'badge-green', cancelada: 'badge-red' };

  return (
    <div>
      {/* Stats */}
      <div className="trocas-grid">
        {[
          { label: 'Em Aberto',      value: r.abertas || 0,           cls: 'rose', icon: '⇄' },
          { label: 'Empréstimos',    value: r.emprestimos_ativos || 0, cls: 'gold', icon: '⟳' },
          { label: 'Atrasadas',      value: r.atrasadas || 0,          cls: 'red',  icon: '⚠' },
          { label: 'Concluídas',     value: r.concluidas || 0,         cls: 'blue', icon: '✓' },
        ].map((s, i) => (
          <div key={i} className={`troca-stat ${s.cls}`}>
            <div style={{ fontSize: 18, opacity: .4, position: 'absolute', top: 12, right: 12 }}>{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs-trocas">
        {[['trocas','⇄ Trocas'], ['consultoras','◉ Consultoras']].map(([id, label]) => (
          <button key={id} className={`tab-troca ${aba === id ? 'active' : ''}`} onClick={() => setAba(id)}>
            {label}
          </button>
        ))}
      </div>

      {/* ── ABA TROCAS ── */}
      {aba === 'trocas' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {[['abertas','Em Aberto'], ['concluidas','Concluídas'], ['todas','Todas']].map(([id, label]) => (
                <button key={id} className={`btn ${filtroStatus === id ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '6px 14px', fontSize: 12 }} onClick={() => setFiltroStatus(id)}>
                  {label}
                </button>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => setModalTroca(true)}>
              + Nova Troca
            </button>
          </div>

          {!trocasFiltradas.length ? (
            <div className="card">
              <div className="empty">
                <div className="empty-icon">⇄</div>
                <div>Nenhuma troca registrada ainda.</div>
                <div style={{ fontSize: 12, marginTop: 6, color: 'var(--dim)' }}>
                  Registre trocas, empréstimos e vendas com outras consultoras.
                </div>
              </div>
            </div>
          ) : (
            trocasFiltradas.map(t => (
              <div key={t.id} className={`troca-card ${t.atrasada ? 'atrasada' : ''}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span className={`troca-tipo ${tipoClass[t.tipo]}`}>{tipoLabel[t.tipo]}</span>
                      <span className={`badge ${t.direcao === 'enviou' ? 'direcao-enviou' : 'direcao-recebeu'}`}>
                        {t.direcao === 'enviou' ? '↑ Eu enviei' : '↓ Eu recebi'}
                      </span>
                      <span className={`badge ${statusClass[t.status]}`}>{statusLabel[t.status]}</span>
                      {t.atrasada && <span className="badge badge-red">⚠ Atrasada</span>}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{t.consultora_nome}</div>
                    <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 2 }}>
                      {fmtData(t.criado_em)}
                      {t.data_combinada && ` · Prazo: ${fmtData(t.data_combinada)}`}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    {t.valor_total > 0 && (
                      <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: 15 }}>
                        R$ {Number(t.valor_total).toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Itens */}
                {t.itens?.filter(i => i.produto_nome).length > 0 && (
                  <div style={{ background: 'var(--surface)', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 12 }}>
                    {t.itens.filter(i => i.produto_nome).map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', color: 'var(--muted)' }}>
                        <span>
                          <span style={{ color: item.tipo_item === 'saida' ? 'var(--rose-l)' : '#bb6bd9', marginRight: 6 }}>
                            {item.tipo_item === 'saida' ? '↑' : '↓'}
                          </span>
                          {item.produto_nome}
                        </span>
                        <span style={{ color: 'var(--text)' }}>{item.quantidade} un</span>
                      </div>
                    ))}
                  </div>
                )}

                {t.observacoes && (
                  <div style={{ fontSize: 12, color: 'var(--dim)', marginBottom: 10, fontStyle: 'italic' }}>
                    "{t.observacoes}"
                  </div>
                )}

                {/* Ações */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {t.status === 'pendente' && (
                    <>
                      <button className="btn btn-green" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => confirmar(t.id)}>
                        ✓ Confirmar
                      </button>
                      <button className="btn btn-ghost" style={{ padding: '5px 12px', fontSize: 11 }}
                        onClick={() => setModalConvite(t)}>
                        📨 Convidar Consultora
                      </button>
                      <button className="btn btn-danger" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => cancelar(t.id)}>
                        Cancelar
                      </button>
                    </>
                  )}
                  {t.status === 'confirmada' && (
                    <button className="btn btn-primary" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => concluir(t.id)}>
                      {t.tipo === 'emprestimo' ? '⟳ Marcar Devolvido' : '✓ Concluir'}
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── ABA CONSULTORAS ── */}
      {aba === 'consultoras' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button className="btn btn-primary" onClick={() => setModalConsultora(true)}>
              + Nova Consultora
            </button>
          </div>
          <div className="card">
            {!(consultoras?.length) ? (
              <div className="empty">
                <div className="empty-icon">👩</div>
                <div>Nenhuma consultora cadastrada.</div>
                <div style={{ fontSize: 12, marginTop: 6, color: 'var(--dim)' }}>
                  Cadastre consultoras da sua rede para registrar trocas.
                </div>
              </div>
            ) : (
              <table>
                <thead>
                  <tr><th>Nome</th><th>WhatsApp</th><th>Cidade</th><th>Trocas Abertas</th><th></th></tr>
                </thead>
                <tbody>
                  {consultoras.map(c => (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="avatar" style={{ width: 28, height: 28, fontSize: 11, background: 'linear-gradient(135deg,#bb6bd9,#e8627a)' }}>
                            {c.nome[0]}
                          </div>
                          <span style={{ fontWeight: 500 }}>{c.nome}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--muted)' }}>{c.whatsapp || c.telefone || '—'}</td>
                      <td style={{ color: 'var(--muted)' }}>{c.cidade || '—'}</td>
                      <td>
                        {Number(c.trocas_abertas) > 0
                          ? <span className="badge badge-gold">{c.trocas_abertas} abertas</span>
                          : <span className="badge badge-green">Nenhuma</span>
                        }
                      </td>
                      <td>
                        <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}
                          onClick={() => { setFormTroca(f => ({ ...f, consultora_id: c.id })); setModalTroca(true); }}>
                          + Troca
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL NOVA TROCA ── */}
      {modalTroca && (
        <div className="overlay" onClick={() => setModalTroca(false)}>
          <div className="modal" style={{ width: 560 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalTroca(false)}>×</button>
            <div className="modal-title">Nova Troca / Empréstimo</div>

            {/* Tipo e direção */}
            <div className="input-row">
              <div className="input-group">
                <label className="input-label">Tipo</label>
                <select className="input" value={formTroca.tipo} onChange={e => setT('tipo')(e.target.value)}>
                  <option value="troca">⇄ Troca de Produto</option>
                  <option value="emprestimo">⟳ Empréstimo</option>
                  <option value="venda">$ Venda entre Consultoras</option>
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Direção</label>
                <select className="input" value={formTroca.direcao} onChange={e => setT('direcao')(e.target.value)}>
                  <option value="enviou">↑ Eu enviei / emprestei</option>
                  <option value="recebeu">↓ Eu recebi / peguei emprestado</option>
                </select>
              </div>
            </div>

            {/* Consultora */}
            <div className="input-group">
              <label className="input-label">Consultora</label>
              <select className="input" value={formTroca.consultora_id} onChange={e => setT('consultora_id')(e.target.value)}>
                <option value="">Selecione uma consultora...</option>
                {(consultoras || []).map(c => <option key={c.id} value={c.id}>{c.nome} {c.cidade ? `· ${c.cidade}` : ''}</option>)}
              </select>
            </div>

            {/* Itens de saída */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label className="input-label" style={{ margin: 0 }}>
                  {formTroca.direcao === 'enviou' ? '↑ Produtos que eu enviei' : '↓ Produtos que eu recebi'}
                </label>
                <button className="btn btn-ghost" style={{ padding: '3px 10px', fontSize: 11 }} onClick={addItemSaida}>+ Add</button>
              </div>
              {formTroca.itens_saida.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center' }}>
                  <select className="input" style={{ flex: 2 }} value={item.produto_id}
                    onChange={e => setItemSaida(i, 'produto_id', e.target.value)}>
                    <option value="">Produto...</option>
                    {(produtos || []).map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                  </select>
                  <input className="input" style={{ width: 70 }} type="number" value={item.quantidade} min="1"
                    onChange={e => setItemSaida(i, 'quantidade', parseInt(e.target.value) || 1)} placeholder="Qtd" />
                  {formTroca.tipo === 'venda' && (
                    <input className="input" style={{ width: 90 }} type="number" value={item.preco_unitario}
                      onChange={e => setItemSaida(i, 'preco_unitario', parseFloat(e.target.value) || 0)} placeholder="R$" />
                  )}
                  <button onClick={() => setFormTroca(f => ({ ...f, itens_saida: f.itens_saida.filter((_, idx) => idx !== i) }))}
                    style={{ background: 'none', border: 'none', color: 'var(--dim)', cursor: 'pointer', fontSize: 20 }}>×</button>
                </div>
              ))}
            </div>

            {/* Itens de entrada (só para troca) */}
            {formTroca.tipo === 'troca' && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label className="input-label" style={{ margin: 0 }}>
                    {formTroca.direcao === 'enviou' ? '↓ Produtos que recebi em troca' : '↑ Produtos que enviei em troca'}
                  </label>
                  <button className="btn btn-ghost" style={{ padding: '3px 10px', fontSize: 11 }} onClick={addItemEntrada}>+ Add</button>
                </div>
                {formTroca.itens_entrada.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center' }}>
                    <select className="input" style={{ flex: 2 }} value={item.produto_id}
                      onChange={e => setItemEntrada(i, 'produto_id', e.target.value)}>
                      <option value="">Produto...</option>
                      {(produtos || []).map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                    </select>
                    <input className="input" style={{ width: 70 }} type="number" value={item.quantidade} min="1"
                      onChange={e => setItemEntrada(i, 'quantidade', parseInt(e.target.value) || 1)} placeholder="Qtd" />
                    <button onClick={() => setFormTroca(f => ({ ...f, itens_entrada: f.itens_entrada.filter((_, idx) => idx !== i) }))}
                      style={{ background: 'none', border: 'none', color: 'var(--dim)', cursor: 'pointer', fontSize: 20 }}>×</button>
                  </div>
                ))}
              </div>
            )}

            {/* Venda */}
            {formTroca.tipo === 'venda' && (
              <div className="input-row">
                <div className="input-group">
                  <label className="input-label">Valor Total (R$)</label>
                  <input className="input" type="number" value={formTroca.valor_total}
                    onChange={e => setT('valor_total')(e.target.value)} placeholder="0,00" />
                </div>
                <div className="input-group">
                  <label className="input-label">Desconto (%)</label>
                  <input className="input" type="number" value={formTroca.desconto}
                    onChange={e => setT('desconto')(e.target.value)} placeholder="0" />
                </div>
              </div>
            )}

            {/* Prazo e obs */}
            {formTroca.tipo === 'emprestimo' && (
              <div className="input-group">
                <label className="input-label">Data de Devolução</label>
                <input className="input" type="date" value={formTroca.data_combinada}
                  onChange={e => setT('data_combinada')(e.target.value)} />
              </div>
            )}
            <div className="input-group">
              <label className="input-label">Observações</label>
              <input className="input" value={formTroca.observacoes}
                onChange={e => setT('observacoes')(e.target.value)}
                placeholder="Detalhes da troca..." />
            </div>

            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModalTroca(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={salvarTroca} disabled={salvando}>
                {salvando ? 'Salvando...' : '✓ Registrar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL NOVA CONSULTORA ── */}
      {modalConsultora && (
        <div className="overlay" onClick={() => setModalConsultora(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalConsultora(false)}>×</button>
            <div className="modal-title">Cadastrar Consultora</div>
            <div className="input-group"><label className="input-label">Nome *</label>
              <input className="input" value={formConsultora.nome} onChange={setC('nome')} placeholder="Nome da consultora" /></div>
            <div className="input-row">
              <div className="input-group"><label className="input-label">Telefone</label>
                <input className="input" value={formConsultora.telefone} onChange={setC('telefone')} placeholder="(11) 9999-9999" /></div>
              <div className="input-group"><label className="input-label">WhatsApp</label>
                <input className="input" value={formConsultora.whatsapp} onChange={setC('whatsapp')} placeholder="(11) 9999-9999" /></div>
            </div>
            <div className="input-row">
              <div className="input-group"><label className="input-label">E-mail</label>
                <input className="input" type="email" value={formConsultora.email} onChange={setC('email')} placeholder="email@exemplo.com" /></div>
              <div className="input-group"><label className="input-label">Cidade</label>
                <input className="input" value={formConsultora.cidade} onChange={setC('cidade')} placeholder="Ex: Joinville - SC" /></div>
            </div>
            <div className="input-group"><label className="input-label">Observações</label>
              <input className="input" value={formConsultora.observacoes} onChange={setC('observacoes')} placeholder="Informações adicionais..." /></div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModalConsultora(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={salvarConsultora} disabled={salvando}>
                {salvando ? 'Salvando...' : 'Cadastrar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL CONVIDAR CONSULTORA ── */}
      {modalConvite && (
        <div className="overlay" onClick={() => setModalConvite(null)}>
          <div className="modal" style={{ width: 440 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalConvite(null)}>×</button>
            <div className="modal-title">📨 Convidar para Confirmar</div>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
              Envie um link para a consultora confirmar a troca pelo sistema. Ela poderá aceitar ou recusar sem precisar ter conta.
            </p>
            <div className="input-group">
              <label className="input-label">E-mail da Consultora</label>
              <input className="input" id="email-convite" type="email" placeholder="email@consultora.com" />
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModalConvite(null)}>Cancelar</button>
              <button className="btn btn-primary" onClick={() => {
                const email = document.getElementById('email-convite').value;
                if (!email) return onToast('Digite o email', 'error');
                gerarConvite(modalConvite.id, email);
              }}>
                Gerar Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── LINK GERADO ── */}
      {linkGerado && (
        <div className="overlay" onClick={() => setLinkGerado(null)}>
          <div className="modal" style={{ width: 480 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setLinkGerado(null)}>×</button>
            <div className="modal-title">✅ Link Gerado!</div>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 14 }}>
              Copie o link abaixo e envie para a consultora pelo WhatsApp ou e-mail. O link expira em 48 horas.
            </p>
            <div className="link-box">
              <div className="link-url">{linkGerado.link}</div>
              <button className="btn btn-primary" style={{ width: '100%' }}
                onClick={() => { navigator.clipboard.writeText(linkGerado.link); onToast('Link copiado!'); }}>
                📋 Copiar Link
              </button>
            </div>
            <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 10, textAlign: 'center' }}>
              Válido até: {new Date(linkGerado.expira_em).toLocaleString('pt-BR')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// ============================================================
// RELATÓRIOS
// ============================================================
function Relatorios() {
  const { data: topProdutos, loading } = useFetch("/relatorios/produtos-mais-vendidos");
  const { data: topClientes } = useFetch("/relatorios/clientes-top");
  if (loading) return <Loading />;
  const maxVenda = topProdutos?.length ? Math.max(...topProdutos.map((p) => Number(p.total_vendido))) : 1;
  return (
    <div className="g2">
      <div className="card">
        <div className="card-header"><span className="card-title">Produtos Mais Vendidos</span></div>
        <div className="card-body">
          {!topProdutos?.length ? <div className="empty">Nenhuma venda registrada ainda.</div>
            : topProdutos.map((p, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                    <span style={{ fontWeight: 500 }}>{p.nome} <span style={{ color: "var(--dim)", fontWeight: 400 }}>({p.total_vendido} un)</span></span>
                    <span style={{ color: "var(--green)" }}>R$ {Number(p.lucro_total).toFixed(2)}</span>
                  </div>
                  <div className="prog"><div className="prog-fill" style={{ width: `${(p.total_vendido / maxVenda) * 100}%` }} /></div>
                </div>
              ))
          }
        </div>
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">Top Clientes</span></div>
        <div className="card-body">
          {!topClientes?.length ? <div className="empty">Nenhum cliente com compras.</div>
            : topClientes.map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 12, color: "var(--dim)", width: 20 }}>#{i + 1}</span>
                  <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{c.nome?.[0]}</div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 12.5, fontWeight: 500 }}>{c.nome}</div><div style={{ fontSize: 11, color: "var(--dim)" }}>{c.total_compras} compras</div></div>
                  <div style={{ color: "var(--rose-l)", fontWeight: 500, fontSize: 13 }}>R$ {Number(c.total_gasto || 0).toFixed(0)}</div>
                </div>
              ))
          }
        </div>
      </div>
    </div>
  );
}

// ============================================================
// APP PRINCIPAL
// ============================================================
const nav = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "estoque", icon: "◫", label: "Estoque" },
  { id: "vendas", icon: "◎", label: "Nova Venda" },
  { id: "clientes", icon: "◉", label: "Clientes" },
  { id: "trocas", icon: "⇄", label: "Trocas" },
  { id: "relatorios", icon: "◧", label: "Relatórios" },
];

const titles = { dashboard: "Dashboard", estoque: "Estoque", vendas: "Nova Venda", clientes: "Clientes", trocas: "Trocas entre Consultoras", relatorios: "Relatórios" };

export default function App() {
  const [usuario, setUsuario] = useState(() => { try { return JSON.parse(localStorage.getItem("usuario")); } catch { return null; } });
  const [page, setPage] = useState("dashboard");
  const { toast, show } = useToast();

  const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("usuario"); setUsuario(null); };

  if (!usuario) return <Login onLogin={setUsuario} />;

const pages = {
    dashboard: <Dashboard />,
    estoque: <Estoque onToast={show} />,
    vendas: <NovaVenda onToast={show} />,
    clientes: <Clientes onToast={show} />,
    trocas: <Trocas onToast={show} />,
    relatorios: <Relatorios />,
  };

  return (
    <>
      <style>{css}</style>
      <Toast toast={toast} />
      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-title">🌸 Glamour<br />Manager</div>
            <div className="logo-sub">Beauty System</div>
          </div>
          <nav className="nav">
            <div className="nav-label">Menu</div>
            {nav.map((item) => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span>{item.icon}</span>{item.label}
              </div>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="user-mini">
              <div className="avatar">{usuario.nome?.[0]}</div>
              <div style={{ flex: 1 }}>
                <div className="user-nm">{usuario.nome}</div>
                <div className="user-pl">{usuario.empresa?.plano || "Básico"}</div>
              </div>
              <button onClick={logout} style={{ background: "none", border: "none", color: "var(--dim)", cursor: "pointer", fontSize: 16 }} title="Sair">⏻</button>
            </div>
          </div>
        </aside>
        <main className="main">
          <div className="topbar">
            <div className="page-title">{titles[page]}</div>
          </div>
          <div className="content">{pages[page]}</div>
        </main>
      </div>
    </>
  );
}