import { useState, useRef, useCallback } from 'react';
import { weeds } from '../data/weeds';
import {
  getToken, setToken, clearToken,
  resizeAndEncode, uploadImage,
  registerNewWeed,
  type WeedData,
} from '../utils/github';
import './AdminPage.css';

type Tab = 'photo' | 'new';
type Status = 'idle' | 'resizing' | 'uploading' | 'done' | 'error';

/* ────────────────────────────────────────────────
   トークン入力フォーム
──────────────────────────────────────────────── */
function TokenForm({ onSave }: { onSave: (t: string) => void }) {
  const [input, setInput] = useState('');
  return (
    <div className="token-section">
      <div className="token-card">
        <h2>🔑 GitHub トークンを設定</h2>
        <p>写真のアップロードにはGitHub Personal Access Tokenが必要です。</p>
        <ol className="token-steps">
          <li>GitHub → Settings → Developer settings</li>
          <li>Personal access tokens → Tokens (classic)</li>
          <li>Generate new token → <strong>repo</strong> にチェック</li>
          <li>生成されたトークンをここに貼る</li>
        </ol>
        <div className="token-input-row">
          <input
            type="password"
            placeholder="ghp_xxxxxxxxxxxx"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="token-input"
          />
          <button
            className="token-save-btn"
            onClick={() => { const t = input.trim(); if (t) { setToken(t); onSave(t); } }}
            disabled={!input.trim()}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────
   写真アップロードタブ（既存雑草）
──────────────────────────────────────────────── */
function PhotoTab() {
  const [selectedId, setSelectedId] = useState(1);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedWeed = weeds.find((w) => w.id === selectedId)!;
  const filename = selectedWeed.imageUrl.split('/').pop()!;

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    setFile(f); setPreview(URL.createObjectURL(f));
    setStatus('idle'); setErrorMsg('');
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    const token = getToken();
    try {
      setStatus('resizing');
      const base64 = await resizeAndEncode(file);
      setStatus('uploading');
      await uploadImage(filename, base64, selectedWeed.name, token);
      setStatus('done');
      setFile(null); setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e: unknown) {
      setStatus('error');
      setErrorMsg(e instanceof Error ? e.message : '不明なエラー');
    }
  };

  return (
    <div className="tab-content">
      {/* 雑草選択 */}
      <div className="field-group">
        <label className="field-label">🌿 雑草を選択</label>
        <div className="weed-grid">
          {weeds.map((w) => (
            <button
              key={w.id}
              className={`weed-select-btn ${selectedId === w.id ? 'selected' : ''}`}
              onClick={() => { setSelectedId(w.id); setStatus('idle'); }}
            >
              {w.name}
            </button>
          ))}
        </div>
      </div>

      {/* 写真選択 */}
      <div className="field-group">
        <label className="field-label">📸 写真を選択</label>
        <div className="upload-area" onClick={() => fileInputRef.current?.click()}>
          {preview
            ? <img src={preview} alt="preview" className="preview-img" />
            : <div className="upload-placeholder">
                <span className="upload-icon">📷</span>
                <p>タップして写真を選ぶ</p>
                <p className="upload-hint">カメラ・アルバムどちらでも</p>
              </div>
          }
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" capture="environment"
          onChange={handleFileChange} style={{ display: 'none' }} />
        {preview && <button className="retake-btn" onClick={() => fileInputRef.current?.click()}>撮り直す</button>}
      </div>

      <button
        className="upload-btn"
        onClick={handleUpload}
        disabled={!file || status === 'resizing' || status === 'uploading'}
      >
        {status === 'resizing' || status === 'uploading' ? '処理中...' : `「${selectedWeed.name}」の写真をアップロード`}
      </button>

      <StatusMessage status={status} errorMsg={errorMsg} />
    </div>
  );
}

/* ────────────────────────────────────────────────
   新規植物登録タブ
──────────────────────────────────────────────── */
const EMPTY_FORM: Omit<WeedData, 'id' | 'imageUrl'> = {
  name: '', scientificName: '', description: '',
  funFact: '', difficulty: 'normal', season: '', habitat: '',
};

function NewPlantTab() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    setFile(f); setPreview(URL.createObjectURL(f));
    setStatus('idle'); setErrorMsg('');
  }, []);

  const canSubmit = form.name.trim() && form.description.trim() && file
    && status !== 'resizing' && status !== 'uploading';

  const handleSubmit = async () => {
    if (!file) return;
    const token = getToken();
    try {
      setStatus('resizing');
      const base64 = await resizeAndEncode(file);
      setStatus('uploading');
      await registerNewWeed(form, base64, token);
      setStatus('done');
      setForm(EMPTY_FORM); setFile(null); setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e: unknown) {
      setStatus('error');
      setErrorMsg(e instanceof Error ? e.message : '不明なエラー');
    }
  };

  return (
    <div className="tab-content">
      {/* 写真 */}
      <div className="field-group">
        <label className="field-label">📸 写真 <span className="required">必須</span></label>
        <div className="upload-area" onClick={() => fileInputRef.current?.click()}>
          {preview
            ? <img src={preview} alt="preview" className="preview-img" />
            : <div className="upload-placeholder">
                <span className="upload-icon">📷</span>
                <p>タップして写真を選ぶ</p>
                <p className="upload-hint">カメラ・アルバムどちらでも</p>
              </div>
          }
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" capture="environment"
          onChange={handleFileChange} style={{ display: 'none' }} />
        {preview && <button className="retake-btn" onClick={() => fileInputRef.current?.click()}>撮り直す</button>}
      </div>

      {/* 名前 */}
      <div className="field-group">
        <label className="field-label">🌿 名前（和名）<span className="required">必須</span></label>
        <input className="text-input" type="text" placeholder="例: セイタカアワダチソウ"
          value={form.name} onChange={set('name')} />
      </div>

      {/* 学名 */}
      <div className="field-group">
        <label className="field-label">🔬 学名 <span className="optional">任意</span></label>
        <input className="text-input" type="text" placeholder="例: Solidago canadensis"
          value={form.scientificName} onChange={set('scientificName')} />
      </div>

      {/* 難易度 */}
      <div className="field-group">
        <label className="field-label">⭐ 難易度</label>
        <div className="radio-group">
          {(['easy', 'normal', 'hard'] as const).map((d) => (
            <label key={d} className={`radio-btn ${form.difficulty === d ? 'selected' : ''}`}>
              <input type="radio" name="difficulty" value={d}
                checked={form.difficulty === d} onChange={set('difficulty')} />
              {d === 'easy' ? '🌱 かんたん' : d === 'normal' ? '🌿 ふつう' : '🌾 むずかしい'}
            </label>
          ))}
        </div>
      </div>

      {/* 季節・場所 */}
      <div className="field-row">
        <div className="field-group">
          <label className="field-label">📅 見られる季節 <span className="optional">任意</span></label>
          <input className="text-input" type="text" placeholder="例: 夏〜秋（7〜10月）"
            value={form.season} onChange={set('season')} />
        </div>
        <div className="field-group">
          <label className="field-label">📍 生息場所 <span className="optional">任意</span></label>
          <input className="text-input" type="text" placeholder="例: 道端・空き地"
            value={form.habitat} onChange={set('habitat')} />
        </div>
      </div>

      {/* 説明 */}
      <div className="field-group">
        <label className="field-label">📖 説明 <span className="required">必須</span></label>
        <textarea className="text-area" rows={3}
          placeholder="この植物の特徴や見分け方など..."
          value={form.description} onChange={set('description')} />
      </div>

      {/* 豆知識 */}
      <div className="field-group">
        <label className="field-label">💡 豆知識 <span className="optional">任意</span></label>
        <textarea className="text-area" rows={3}
          placeholder="面白いエピソードや用途など..."
          value={form.funFact} onChange={set('funFact')} />
      </div>

      <button className="upload-btn" onClick={handleSubmit} disabled={!canSubmit}>
        {status === 'resizing' || status === 'uploading' ? '処理中...' : '植物を登録する 🌱'}
      </button>

      <StatusMessage status={status} errorMsg={errorMsg} />
    </div>
  );
}

/* ────────────────────────────────────────────────
   ステータス表示
──────────────────────────────────────────────── */
function StatusMessage({ status, errorMsg }: { status: Status; errorMsg: string }) {
  if (status === 'idle') return null;
  const msgs: Record<Status, string> = {
    idle: '',
    resizing: '📐 画像をリサイズ中...',
    uploading: '⬆️ GitHubにアップロード中...',
    done: '✅ 完了！1〜2分で反映されます',
    error: `❌ エラー: ${errorMsg}`,
  };
  return (
    <>
      <div className={`status-msg status-${status}`}>{msgs[status]}</div>
      {status === 'done' && (
        <div className="deploy-info">
          <p>🚀 GitHub Actionsが自動デプロイ中です</p>
          <a href="https://github.com/Yuga-Otake/Zasso/actions"
            target="_blank" rel="noopener noreferrer" className="actions-link">
            デプロイ状況を確認 →
          </a>
        </div>
      )}
    </>
  );
}

/* ────────────────────────────────────────────────
   AdminPage 本体
──────────────────────────────────────────────── */
export function AdminPage({ onBack }: { onBack: () => void }) {
  const [token, setTokenState] = useState(getToken());
  const [tab, setTab] = useState<Tab>('photo');

  return (
    <div className="admin-page">
      <div className="admin-header">
        <button className="back-btn" onClick={onBack}>← 戻る</button>
        <h1 className="admin-title">📷 写真管理</h1>
      </div>

      {!token ? (
        <TokenForm onSave={setTokenState} />
      ) : (
        <>
          <div className="token-saved">
            <span>🔑 トークン設定済み</span>
            <button className="token-clear-btn" onClick={() => { clearToken(); setTokenState(''); }}>変更</button>
          </div>

          <div className="tab-bar">
            <button className={`tab-btn ${tab === 'photo' ? 'active' : ''}`} onClick={() => setTab('photo')}>
              📸 写真を更新
            </button>
            <button className={`tab-btn ${tab === 'new' ? 'active' : ''}`} onClick={() => setTab('new')}>
              🌱 新しい植物を登録
            </button>
          </div>

          {tab === 'photo' ? <PhotoTab /> : <NewPlantTab />}
        </>
      )}
    </div>
  );
}
