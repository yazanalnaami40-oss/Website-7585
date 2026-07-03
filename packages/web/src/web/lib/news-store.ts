// News posts — persisted in localStorage

export interface NewsPost {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
}

const KEY = "sh_news";

function getAll(): NewsPost[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function saveAll(posts: NewsPost[]): void {
  localStorage.setItem(KEY, JSON.stringify(posts));
}

export function getAllNews(): NewsPost[] {
  return getAll();
}

export function addNews(post: Omit<NewsPost, "id">): void {
  const posts = getAll();
  posts.push({ ...post, id: Date.now() });
  saveAll(posts);
}

export function deleteNews(id: number): void {
  const posts = getAll();
  saveAll(posts.filter(p => p.id !== id));
}
