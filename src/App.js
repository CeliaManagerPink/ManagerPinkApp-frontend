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

.search-bar { display:flex; align-items:center; gap:8px; padding:10px 14px; background:var(--surface); border-bottom:1px solid var(--border); }
.search-input { flex:1; background:var(--card); border:1px solid var(--border); border-radius:8px; padding:8px 12px; color:var(--text); font-size:13px; font-family:'DM Sans',sans-serif; outline:none; }
.search-input:focus { border-color:var(--rose); }
.pagination { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-top:1px solid var(--border); font-size:12.5px; color:var(--muted); }
.pag-btns { display:flex; gap:6px; }
.pag-btn { padding:5px 12px; border-radius:7px; border:1px solid var(--border); background:var(--card); color:var(--muted); cursor:pointer; font-size:12px; }
.pag-btn:hover { color:var(--text); border-color:var(--muted); }
.pag-btn.active { background:var(--rose); color:#fff; border-color:var(--rose); }
.pag-btn:disabled { opacity:0.4; cursor:default; }
.venda-modal-layout { display:grid; grid-template-columns:1fr 340px; gap:16px; height:70vh; }
.venda-modal-lista { overflow-y:auto; }
.venda-modal-carrinho { overflow-y:auto; border-left:1px solid var(--border); padding-left:16px; }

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
// POST /importar/planilha
// ============================================================
router.post('/planilha', autenticar, upload.single('arquivo'), async (req, res) => {
  if (!req.file) return res.status(400).json({ erro: 'Nenhum arquivo enviado' });

  const { empresa_id } = req.usuario;
  const resultado = { total: 0, importados: 0, ignorados: 0, erros: [] };

  try {
    const wb   = XLSX.read(req.file.buffer, { type: 'buffer' });
    const aba  = wb.SheetNames.find(n => n.toLowerCase().includes('produto')) || wb.SheetNames[0];
    const ws   = wb.Sheets[aba];
    const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

    const dados = rows.filter(row => {
      const nome = Object.values(row)[0]?.toString().toLowerCase();
      return nome && !nome.includes('nome do produto') && !nome.includes('produto');
    });

    resultado.total = dados.length;

    const categoriasCache = {};
    const getCategoriaId = async (nomeCategoria) => {
      const nome = nomeCategoria || 'Outros';
      if (categoriasCache[nome]) return categoriasCache[nome];
      const { rows: ex } = await db.query(
        'SELECT id FROM categorias WHERE empresa_id=$1 AND LOWER(nome)=LOWER($2)', [empresa_id, nome]
      );
      if (ex[0]) { categoriasCache[nome] = ex[0].id; return ex[0].id; }
      const { rows: nova } = await db.query(
        'INSERT INTO categorias (empresa_id, nome) VALUES ($1,$2) RETURNING id', [empresa_id, nome]
      );
      categoriasCache[nome] = nova[0].id;
      return nova[0].id;
    };

    for (let i = 0; i < dados.length; i++) {
      const row   = dados[i];
      const vals  = Object.values(row);
      const nome  = (row['Nome do Produto *'] || row['Nome do Produto'] || row['Nome'] || vals[0] || '').toString().trim();
      const cat   = (row['Categoria *'] || row['Categoria'] || vals[1] || 'Outros').toString().trim();
      const marca = (row['Marca'] || vals[2] || 'Mary Kay').toString().trim();
      const custo = parseFloat((row['Preço de Custo (R$)*'] || vals[4] || '0').toString().replace(/[R$\s.]/g, '').replace(',', '.')) || 0;
      const venda = parseFloat((row['Preço de Venda (R$)*'] || vals[5] || '0').toString().replace(/[R$\s.]/g, '').replace(',', '.')) || 0;
      const estAtual = parseInt(row['Estoque Inicial *'] || vals[7] || 0) || 0;
      const estMin   = parseInt(row['Estoque Mínimo']    || vals[8] || 3) || 3;

      if (!nome) { resultado.ignorados++; continue; }
      if (venda <= 0) { resultado.erros.push(`"${nome}" sem preço de venda`); resultado.ignorados++; continue; }

      const { rows: ex } = await db.query(
        'SELECT id FROM produtos WHERE empresa_id=$1 AND LOWER(nome)=LOWER($2)', [empresa_id, nome]
      );
      if (ex[0]) { resultado.ignorados++; continue; }

      const categoria_id = await getCategoriaId(cat);
      await db.query(
        `INSERT INTO produtos (empresa_id, categoria_id, nome, marca, preco_custo, preco_venda, estoque_atual, estoque_minimo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
        [empresa_id, categoria_id, nome, marca, custo, venda, estAtual, estMin]
      );
      resultado.importados++;
    }

    res.json({ ...resultado, mensagem: `✅ ${resultado.importados} produto(s) importado(s).` });
  } catch (e) {
    res.status(500).json({ erro: 'Erro ao processar arquivo: ' + e.message });
  }
});

module.exports = router;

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
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const POR_PAGINA = 20;
  const [form, setForm] = useState({ nome: "", marca: "", categoria_id: "", preco_custo: "", preco_venda: "", estoque_atual: "", estoque_minimo: 5 });
  const [salvando, setSalvando] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const produtosFiltrados = (produtos || []).filter(p =>
    !busca || p.nome.toLowerCase().includes(busca.toLowerCase()) || (p.marca || "").toLowerCase().includes(busca.toLowerCase())
  );
  const totalPaginas = Math.ceil(produtosFiltrados.length / POR_PAGINA);
  const produtosPagina = produtosFiltrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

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

  useEffect(() => { setPagina(1); }, [busca]);

  if (loading) return <Loading />;

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <span className="card-title">Lista de Produtos <span style={{color:"var(--dim)",fontSize:12}}>({produtosFiltrados.length})</span></span>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModalImport(true)}>📥 Planilha</button>
            <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModalNFe(true)}>📄 NF-e</button>
            <button className="btn btn-primary" style={{ padding: "5px 12px", fontSize: 11 }} onClick={() => setModal({})}>+ Produto</button>
          </div>
        </div>

        {/* Barra de busca */}
        <div className="search-bar">
          <span style={{color:"var(--dim)"}}>🔍</span>
          <input className="search-input" placeholder="Buscar por nome ou marca..." value={busca} onChange={e => { setBusca(e.target.value); }} />
          {busca && <button onClick={() => setBusca("")} style={{background:"none",border:"none",color:"var(--dim)",cursor:"pointer",fontSize:18}}>×</button>}
        </div>

        {!produtosFiltrados.length ? (
          <div className="empty"><div className="empty-icon">📦</div>{busca ? "Nenhum produto encontrado." : "Nenhum produto cadastrado ainda."}</div>
        ) : (
          <>
            <table>
              <thead>
                <tr><th>Produto</th><th>Categoria</th><th>Custo</th><th>Venda</th><th>Margem</th><th>Estoque</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {produtosPagina.map((p) => {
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

            {/* Paginação */}
            {totalPaginas > 1 && (
              <div className="pagination">
                <span>Mostrando {((pagina-1)*POR_PAGINA)+1}–{Math.min(pagina*POR_PAGINA, produtosFiltrados.length)} de {produtosFiltrados.length} produtos</span>
                <div className="pag-btns">
                  <button className="pag-btn" disabled={pagina === 1} onClick={() => setPagina(p => p - 1)}>← Anterior</button>
                  {Array.from({length: Math.min(5, totalPaginas)}, (_, i) => {
                    const p = Math.max(1, Math.min(pagina - 2, totalPaginas - 4)) + i;
                    return p <= totalPaginas ? (
                      <button key={p} className={`pag-btn ${p === pagina ? "active" : ""}`} onClick={() => setPagina(p)}>{p}</button>
                    ) : null;
                  })}
                  <button className="pag-btn" disabled={pagina === totalPaginas} onClick={() => setPagina(p => p + 1)}>Próxima →</button>
                </div>
              </div>
            )}
          </>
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

      {modalImport && <ImportarPlanilha onToast={onToast} onClose={() => setModalImport(false)} onSuccess={refetch} />}
      {modalNFe && <ImportarNFe onToast={onToast} onClose={() => setModalNFe(false)} onSuccess={refetch} />}
    </div>
  );
}

// ============================================================
// NOVA VENDA
// ============================================================
function NovaVenda({ onToast }) {
  const { data: produtos } = useFetch("/produtos");
  const { data: clientes } = useFetch("/clientes");
  const [modalAberto, setModalAberto] = useState(false);
  const [carrinho, setCarrinho] = useState([]);
  const [desconto, setDesconto] = useState(0);
  const [clienteId, setClienteId] = useState("");
  const [pagamento, setPagamento] = useState("pix");
  const [salvando, setSalvando] = useState(false);
  const [buscaProd, setBuscaProd] = useState("");
  const [buscaCliente, setBuscaCliente] = useState("");
  const [vendaConcluida, setVendaConcluida] = useState(null);

  const addItem = (p) => setCarrinho((c) => {
    const ex = c.find((x) => x.id === p.id);
    if (ex) return c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x);
    return [...c, { ...p, qty: 1 }];
  });
  const remItem = (id) => setCarrinho((c) => c.filter((x) => x.id !== id));
  const setQty = (id, qty) => {
    if (qty <= 0) return remItem(id);
    setCarrinho(c => c.map(x => x.id === id ? { ...x, qty } : x));
  };

  const subtotal = carrinho.reduce((s, i) => s + Number(i.preco_venda) * i.qty, 0);
  const descontoVal = subtotal * (desconto / 100);
  const total = subtotal - descontoVal;
  const custo = carrinho.reduce((s, i) => s + Number(i.preco_custo) * i.qty, 0);
  const lucro = total - custo;
  const margem = total > 0 ? ((lucro / total) * 100).toFixed(1) : 0;
  const fmt = (v) => `R$ ${Number(v).toFixed(2)}`;

  const prodsFiltrados = (produtos || []).filter(p =>
    !buscaProd || p.nome.toLowerCase().includes(buscaProd.toLowerCase()) || (p.marca||"").toLowerCase().includes(buscaProd.toLowerCase())
  );
  const clientesFiltrados = (clientes || []).filter(c =>
    !buscaCliente || c.nome.toLowerCase().includes(buscaCliente.toLowerCase())
  );

  const finalizar = async () => {
    if (!carrinho.length) return onToast("Carrinho vazio", "error");
    setSalvando(true);
    const res = await api.post("/vendas", { cliente_id: clienteId || null, desconto_pct: desconto, forma_pagamento: pagamento, itens: carrinho.map((i) => ({ produto_id: i.id, quantidade: i.qty })) });
    setSalvando(false);
    if (res.erro) return onToast(res.erro, "error");
    setVendaConcluida({ total, lucro, margem });
    setCarrinho([]); setDesconto(0); setClienteId(""); setModalAberto(false);
  };

  const novaVenda = () => { setVendaConcluida(null); setModalAberto(true); };

  return (
    <div>
      {/* Tela principal */}
      {vendaConcluida ? (
        <div style={{ textAlign:"center", padding:"60px 20px" }}>
          <div style={{ fontSize:60, marginBottom:16 }}>✅</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, color:"var(--text)", marginBottom:24 }}>Venda Concluída!</div>
          <div className="card" style={{ display:"inline-block", minWidth:300, marginBottom:24 }}>
            <div className="card-body">
              {[
                { label:"Total", val: fmt(vendaConcluida.total), cor:"var(--green)" },
                { label:"Lucro", val: fmt(vendaConcluida.lucro), cor:"var(--green)" },
                { label:"Margem", val: `${vendaConcluida.margem}%`, cor:"var(--blue)" },
              ].map((i,idx) => (
                <div key={idx} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                  <span style={{ color:"var(--muted)" }}>{i.label}</span>
                  <span style={{ color:i.cor, fontWeight:700, fontSize:15 }}>{i.val}</span>
                </div>
              ))}
            </div>
          </div>
          <div><button className="btn btn-primary" style={{ padding:"12px 32px" }} onClick={novaVenda}>+ Nova Venda</button></div>
        </div>
      ) : (
        <div style={{ textAlign:"center", padding:"60px 20px" }}>
          <div style={{ fontSize:52, marginBottom:16 }}>🛒</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, color:"var(--text)", marginBottom:8 }}>Registrar Nova Venda</div>
          <div style={{ color:"var(--muted)", fontSize:13, marginBottom:28 }}>Busque produtos e clientes de forma rápida</div>
          <button className="btn btn-primary" style={{ padding:"13px 36px", fontSize:15 }} onClick={() => setModalAberto(true)}>
            ◎ Iniciar Venda
          </button>
        </div>
      )}

      {/* Modal de venda */}
      {modalAberto && (
        <div className="overlay" onClick={() => setModalAberto(false)}>
          <div className="modal" style={{ width:"90vw", maxWidth:900, maxHeight:"90vh" }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalAberto(false)}>×</button>
            <div className="modal-title">🛒 Nova Venda</div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:16, height:"72vh" }}>
              {/* Lista de produtos */}
              <div style={{ display:"flex", flexDirection:"column", overflow:"hidden" }}>
                <input className="search-input" placeholder="🔍 Buscar produto ou marca..." value={buscaProd}
                  onChange={e => setBuscaProd(e.target.value)}
                  style={{ marginBottom:10, padding:"9px 12px" }} />
                <div style={{ flex:1, overflowY:"auto", border:"1px solid var(--border)", borderRadius:10 }}>
                  {!prodsFiltrados.length ? (
                    <div className="empty"><div className="empty-icon">📦</div>Nenhum produto encontrado.</div>
                  ) : prodsFiltrados.map(p => {
                    const noCarrinho = carrinho.find(c => c.id === p.id);
                    return (
                      <div key={p.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderBottom:"1px solid rgba(61,42,42,0.4)", background: noCarrinho ? "rgba(232,98,122,0.05)" : "transparent" }}>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:500, fontSize:13 }}>{p.nome}</div>
                          <div style={{ fontSize:11, color:"var(--dim)" }}>{p.marca} · {p.estoque_atual} em estoque</div>
                        </div>
                        <span style={{ color:"var(--rose-l)", fontWeight:600, fontSize:13 }}>{fmt(p.preco_venda)}</span>
                        <button
                          style={{ width:30, height:30, borderRadius:15, border:"1px solid", borderColor: noCarrinho ? "var(--rose)" : "var(--border)", background: noCarrinho ? "var(--rose)" : "var(--card)", color: noCarrinho ? "#fff" : "var(--rose)", cursor:"pointer", fontSize:18, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}
                          onClick={() => addItem(p)}
                          disabled={p.estoque_atual <= 0}
                        >
                          {noCarrinho ? noCarrinho.qty : "+"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Carrinho */}
              <div style={{ display:"flex", flexDirection:"column", borderLeft:"1px solid var(--border)", paddingLeft:16, overflow:"hidden" }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:16, marginBottom:10, color:"var(--text)" }}>
                  Carrinho {carrinho.length > 0 && <span style={{ fontSize:12, color:"var(--rose)" }}>({carrinho.reduce((s,i)=>s+i.qty,0)} itens)</span>}
                </div>

                {carrinho.length === 0 ? (
                  <div style={{ textAlign:"center", padding:"20px 0", color:"var(--dim)", fontSize:13 }}>🛒 Adicione produtos</div>
                ) : (
                  <div style={{ flex:1, overflowY:"auto", marginBottom:10 }}>
                    {carrinho.map(i => (
                      <div key={i.id} style={{ display:"flex", alignItems:"center", gap:8, paddingBottom:8, borderBottom:"1px solid rgba(61,42,42,0.3)", marginBottom:8, fontSize:12.5 }}>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:500 }}>{i.nome}</div>
                          <div style={{ fontSize:11, color:"var(--dim)" }}>{fmt(i.preco_venda)}/un</div>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                          <button onClick={() => setQty(i.id, i.qty-1)} style={{ width:22, height:22, borderRadius:11, border:"1px solid var(--border)", background:"var(--card)", color:"var(--muted)", cursor:"pointer", fontSize:14 }}>−</button>
                          <span style={{ minWidth:20, textAlign:"center" }}>{i.qty}</span>
                          <button onClick={() => setQty(i.id, i.qty+1)} style={{ width:22, height:22, borderRadius:11, border:"1px solid var(--border)", background:"var(--card)", color:"var(--muted)", cursor:"pointer", fontSize:14 }}>+</button>
                        </div>
                        <span style={{ color:"var(--rose-l)", fontWeight:600, minWidth:60, textAlign:"right" }}>{fmt(i.preco_venda*i.qty)}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ borderTop:"1px solid var(--border)", paddingTop:10 }}>
                  {/* Busca cliente */}
                  <div style={{ marginBottom:8 }}>
                    <div style={{ fontSize:9.5, color:"var(--dim)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>Cliente</div>
                    <input className="search-input" placeholder="🔍 Buscar cliente..." value={buscaCliente}
                      onChange={e => { setBuscaCliente(e.target.value); setClienteId(""); }}
                      style={{ fontSize:12 }} />
                    {buscaCliente && (
                      <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, maxHeight:100, overflowY:"auto", marginTop:4 }}>
                        <div style={{ padding:"7px 10px", cursor:"pointer", fontSize:12, color:"var(--dim)" }} onClick={() => { setClienteId(""); setBuscaCliente(""); }}>
                          Sem cliente
                        </div>
                        {clientesFiltrados.slice(0,5).map(c => (
                          <div key={c.id} style={{ padding:"7px 10px", cursor:"pointer", fontSize:12, borderTop:"1px solid rgba(61,42,42,0.3)", background: clienteId===c.id ? "rgba(232,98,122,0.1)" : "transparent", color: clienteId===c.id ? "var(--rose-l)" : "var(--text)" }}
                            onClick={() => { setClienteId(c.id); setBuscaCliente(c.nome); }}>
                            {c.nome}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
                    <div>
                      <div style={{ fontSize:9.5, color:"var(--dim)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>Desconto %</div>
                      <input className="input" type="number" value={desconto} onChange={e => setDesconto(Number(e.target.value))} min="0" max="100" style={{ fontSize:12, padding:"7px 10px" }} />
                    </div>
                    <div>
                      <div style={{ fontSize:9.5, color:"var(--dim)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>Pagamento</div>
                      <select className="input" value={pagamento} onChange={e => setPagamento(e.target.value)} style={{ fontSize:12, padding:"7px 10px" }}>
                        {["pix","dinheiro","cartao_credito","cartao_debito"].map(p => <option key={p} value={p}>{p.replace("_"," ")}</option>)}
                      </select>
                    </div>
                  </div>

                  <div style={{ background:"var(--surface)", borderRadius:8, padding:10, marginBottom:8 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}><span style={{ color:"var(--muted)" }}>Subtotal</span><span>{fmt(subtotal)}</span></div>
                    {desconto > 0 && <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}><span style={{ color:"var(--muted)" }}>Desconto {desconto}%</span><span style={{ color:"var(--red)" }}>− {fmt(descontoVal)}</span></div>}
                    <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700, fontSize:15, paddingTop:6, borderTop:"1px solid var(--border)", marginTop:4 }}><span>Total</span><span style={{ color:"var(--green)" }}>{fmt(total)}</span></div>
                  </div>

                  <div style={{ background:"rgba(111,207,151,0.08)", border:"1px solid rgba(111,207,151,0.2)", borderRadius:8, padding:"8px 10px", marginBottom:10, textAlign:"center" }}>
                    <div style={{ fontSize:9, color:"var(--dim)", letterSpacing:2, marginBottom:2 }}>LUCRO</div>
                    <div style={{ color:"var(--green)", fontFamily:"'Cormorant Garamond',serif", fontSize:18 }}>{fmt(lucro)}</div>
                    <div style={{ color:"var(--green)", fontSize:10, opacity:.8 }}>Margem: {margem}%</div>
                  </div>

                  <button className="btn btn-primary" style={{ width:"100%", padding:11 }} onClick={finalizar} disabled={salvando || !carrinho.length}>
                    {salvando ? "Registrando..." : "✓ Finalizar Venda"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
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
  { id: "relatorios", icon: "◧", label: "Relatórios" },
];
const titles = { dashboard: "Dashboard", estoque: "Estoque", vendas: "Nova Venda", clientes: "Clientes", relatorios: "Relatórios" };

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