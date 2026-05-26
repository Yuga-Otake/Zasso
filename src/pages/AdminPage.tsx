import { useState, useRef, useCallback } from 'react';
import { weeds } from '../data/weeds';
import { getToken, setToken, clearToken, resizeAndEncode, uploadImage } from '../utils/github';
import './AdminPage.css';

type Status = 'idle' | 'resizing' | 'uploading' | 'done' | 'error';

export function AdminPage({ onBack }: { onBack: () => void }) {
  const [token, setTokenState] = useState(getToken());
  const [tokenInput, setTokenInput] = useState('');
  const [selectedId, setSelectedId] = useState<number>(1);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedWeed = weeds.find((w) => w.id === selectedId)!;
  const filename = selectedWeed.imageUrl.split('/').pop()!; // 例: 01_tanpopo.jpg

  const handleSaveToken = () => {
    const t = tokenInput.trim();
    if (!t) return;
    setToken(t);
    setTokenState(t);
    setTokenInput('');
  };

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setStatus('idle');
    setErrorMsg('');
  }, []);

  const handleUpload = async () => {
    if (!file || !token) return;
    try {
      setStatus('resizing');
      const base64 = await resizeAndEncode(file);
      setStatus('uploading');
      await uploadImage(filename, base64, selectedWeed.name, token);
      setStatus('done');
      setFile(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e: unknown) {
      setStatus('error');
      setErrorMsg(e instanceof Error ? e.message : '不明なエラー');
    }
  };

  const statusMessage: Record<Status, string> = {
    idle: '',
    resizing: '📐 画像をリサイズ中...',
    uploading: '⬆️ GitHubにアップロード中...',
    done: '✅ アップロード完了！1〜2分で反映されます',
    error: `❌ エラー: ${errorMsg}`,
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <button className="back-btn" onClick={onBack}>← 戻る</button>
        <h1 className="admin-title">📷 写真管理</h1>
      </div>

      {/* トークン設定 */}
      {!token ? (
        <div className="token-section">
          <div className="token-card">
            <h2>🔑 GitHub トークンを設定</h2>
            <p>写真をアップロードするにはGitHub Personal Access Tokenが必要です。</p>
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
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                className="token-input"
              />
              <button className="token-save-btn" onClick={handleSaveToken} disabled={!tokenInput.trim()}>
                保存
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="upload-section">
          <div className="token-saved">
            <span>🔑 トークン設定済み</span>
            <button className="token-clear-btn" onClick={() => { clearToken(); setTokenState(''); }}>
              変更
            </button>
          </div>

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

          {/* 写真アップロード */}
          <div className="field-group">
            <label className="field-label">📸 写真を選択</label>
            <div
              className="upload-area"
              onClick={() => fileInputRef.current?.click()}
            >
              {preview ? (
                <img src={preview} alt="preview" className="preview-img" />
              ) : (
                <div className="upload-placeholder">
                  <span className="upload-icon">📷</span>
                  <p>タップして写真を選ぶ</p>
                  <p className="upload-hint">カメラ・アルバムどちらでも</p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            {preview && (
              <button className="retake-btn" onClick={() => fileInputRef.current?.click()}>
                撮り直す
              </button>
            )}
          </div>

          {/* アップロードボタン */}
          <button
            className="upload-btn"
            onClick={handleUpload}
            disabled={!file || status === 'resizing' || status === 'uploading'}
          >
            {status === 'resizing' || status === 'uploading'
              ? '処理中...'
              : `「${selectedWeed.name}」の写真をアップロード`}
          </button>

          {/* ステータス */}
          {status !== 'idle' && (
            <div className={`status-msg status-${status}`}>
              {statusMessage[status]}
            </div>
          )}

          {status === 'done' && (
            <div className="deploy-info">
              <p>🚀 GitHub Actionsが自動でデプロイ中です</p>
              <a
                href="https://github.com/Yuga-Otake/Zasso/actions"
                target="_blank"
                rel="noopener noreferrer"
                className="actions-link"
              >
                デプロイ状況を確認 →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
