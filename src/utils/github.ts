const REPO = 'Yuga-Otake/Zasso';
const API_BASE = 'https://api.github.com';

// トークンの保存・取得
export const getToken = () => localStorage.getItem('gh_token') ?? '';
export const setToken = (t: string) => localStorage.setItem('gh_token', t);
export const clearToken = () => localStorage.removeItem('gh_token');

// 画像をリサイズして base64 に変換（最大800px）
export async function resizeAndEncode(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) { height = Math.round((height * MAX) / width); width = MAX; }
        else { width = Math.round((width * MAX) / height); height = MAX; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      resolve(dataUrl.split(',')[1]); // base64部分のみ
    };
    img.onerror = reject;
    img.src = url;
  });
}

// 既存ファイルのSHAを取得（更新時に必要）
async function getFileSha(path: string, token: string): Promise<string | null> {
  const res = await fetch(`${API_BASE}/repos/${REPO}/contents/${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`SHA取得失敗: ${res.status}`);
  const data = await res.json();
  return data.sha;
}

// ファイルをコミット
export async function uploadImage(
  filename: string,
  base64: string,
  weedName: string,
  token: string
): Promise<void> {
  const path = `public/images/${filename}`;
  const sha = await getFileSha(path, token);

  const body: Record<string, string> = {
    message: `feat: ${weedName}の写真を追加`,
    content: base64,
  };
  if (sha) body.sha = sha;

  const res = await fetch(`${API_BASE}/repos/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `アップロード失敗: ${res.status}`);
  }
}
