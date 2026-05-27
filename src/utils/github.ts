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

// ファイルをコミット（汎用）
async function commitFile(
  path: string,
  base64: string,
  message: string,
  token: string
): Promise<void> {
  const sha = await getFileSha(path, token);
  const body: Record<string, string> = { message, content: base64 };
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
    throw new Error(err.message ?? `コミット失敗: ${res.status}`);
  }
}

// 既存雑草の写真をアップロード
export async function uploadImage(
  filename: string,
  base64: string,
  weedName: string,
  token: string
): Promise<void> {
  await commitFile(
    `public/images/${filename}`,
    base64,
    `feat: ${weedName}の写真を追加`,
    token
  );
}

// weeds-custom.json の現在の内容をGitHubから取得
async function fetchCustomWeedsFromGitHub(token: string): Promise<{ weeds: WeedData[]; sha: string | null }> {
  const res = await fetch(`${API_BASE}/repos/${REPO}/contents/public/weeds-custom.json`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
  });
  if (res.status === 404) return { weeds: [], sha: null };
  if (!res.ok) throw new Error(`取得失敗: ${res.status}`);
  const data = await res.json();
  const decoded = JSON.parse(atob(data.content.replace(/\n/g, '')));
  return { weeds: Array.isArray(decoded) ? decoded : [], sha: data.sha };
}

export type WeedData = {
  id: number;
  name: string;
  scientificName: string;
  imageUrl: string;
  description: string;
  funFact: string;
  difficulty: 'easy' | 'normal' | 'hard';
  season: string;
  habitat: string;
};

// 新しい植物を登録（写真アップロード + JSON更新）
export async function registerNewWeed(
  weedData: Omit<WeedData, 'id' | 'imageUrl'>,
  imageBase64: string,
  token: string
): Promise<void> {
  const id = Date.now();
  const filename = `custom_${id}.jpg`;
  const imageUrl = `/Zasso/images/${filename}`;

  // 1. 写真をアップロード
  await commitFile(
    `public/images/${filename}`,
    imageBase64,
    `feat: 新しい植物「${weedData.name}」の写真を追加`,
    token
  );

  // 2. weeds-custom.json を更新
  const { weeds: existing, sha } = await fetchCustomWeedsFromGitHub(token);
  const newWeed: WeedData = { ...weedData, id, imageUrl };
  const updated = [...existing, newWeed];
  const jsonBase64 = btoa(unescape(encodeURIComponent(JSON.stringify(updated, null, 2))));

  const body: Record<string, string> = {
    message: `feat: 新しい植物「${weedData.name}」を追加`,
    content: jsonBase64,
  };
  if (sha) body.sha = sha;

  const res = await fetch(`${API_BASE}/repos/${REPO}/contents/public/weeds-custom.json`, {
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
    throw new Error(err.message ?? `JSON更新失敗: ${res.status}`);
  }
}
