export interface User {
  username: string;
  createdAt: string;
}

export interface DbResume {
  id: string;
  userId: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface DbHistoryItem {
  id: string;
  userId: string;
  candidateName: string;
  featureId: string;
  targetCompany: string | null;
  targetRole: string | null;
  timestamp: string;
  outputLabel: string;
  output: string;
  downloadable: boolean;
}

// Local storage key helpers
const KEYS = {
  USERS: 'forge_users',
  RESUMES: 'forge_resumes',
  HISTORY: 'forge_history',
};

// Private helpers to read/write raw tables
function readTable<T>(key: string): T[] {
  const data = localStorage.getItem(key);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error(`Failed to parse table: ${key}`, e);
    return [];
  }
}

function writeTable<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// Auth Database Actions
export function signup(username: string, password: string): User {
  const name = username.trim();
  const pass = password.trim();

  if (!name || !pass) {
    throw new Error('Username and password are required.');
  }

  const users = readTable<{ username: string; pass: string; createdAt: string }>(KEYS.USERS);
  const exists = users.some(u => u.username.toLowerCase() === name.toLowerCase());

  if (exists) {
    throw new Error('Username is already taken.');
  }

  const newUser = {
    username: name,
    pass, // Storing simply in local mock DB
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeTable(KEYS.USERS, users);

  return { username: newUser.username, createdAt: newUser.createdAt };
}

export function login(username: string, password: string): User {
  const name = username.trim();
  const pass = password.trim();

  const users = readTable<{ username: string; pass: string; createdAt: string }>(KEYS.USERS);
  const user = users.find(u => u.username.toLowerCase() === name.toLowerCase() && u.pass === pass);

  if (!user) {
    throw new Error('Invalid username or password.');
  }

  return { username: user.username, createdAt: user.createdAt };
}

// Resumes Database Actions
export function getResumes(userId: string): DbResume[] {
  const allResumes = readTable<DbResume>(KEYS.RESUMES);
  return allResumes.filter(r => r.userId.toLowerCase() === userId.toLowerCase());
}

export function saveResume(userId: string, id: string, title: string, content: string): DbResume {
  const allResumes = readTable<DbResume>(KEYS.RESUMES);
  const now = new Date().toISOString();

  let resume: DbResume;

  if (id) {
    // Update existing
    const index = allResumes.findIndex(r => r.id === id && r.userId.toLowerCase() === userId.toLowerCase());
    if (index === -1) {
      throw new Error('Resume not found or unauthorized.');
    }
    allResumes[index] = {
      ...allResumes[index],
      title: title.trim() || 'Untitled Resume',
      content,
      updatedAt: now,
    };
    resume = allResumes[index];
  } else {
    // Create new
    resume = {
      id: 'resume_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      userId: userId.toLowerCase(),
      title: title.trim() || 'Untitled Resume',
      content,
      updatedAt: now,
    };
    allResumes.push(resume);
  }

  writeTable(KEYS.RESUMES, allResumes);
  return resume;
}

export function deleteResume(userId: string, id: string): void {
  const allResumes = readTable<DbResume>(KEYS.RESUMES);
  const filtered = allResumes.filter(r => !(r.id === id && r.userId.toLowerCase() === userId.toLowerCase()));
  writeTable(KEYS.RESUMES, filtered);
}

// History Database Actions
export function getHistory(userId: string, featureId?: string): DbHistoryItem[] {
  const allHistory = readTable<DbHistoryItem>(KEYS.HISTORY);
  const userHistory = allHistory.filter(h => h.userId.toLowerCase() === userId.toLowerCase());
  if (featureId) {
    return userHistory.filter(h => h.featureId === featureId);
  }
  return userHistory;
}

export function saveHistoryItem(userId: string, item: Omit<DbHistoryItem, 'userId'>): DbHistoryItem {
  const allHistory = readTable<DbHistoryItem>(KEYS.HISTORY);
  
  const newItem: DbHistoryItem = {
    ...item,
    userId: userId.toLowerCase(),
  };

  // Remove existing duplicate session if present
  const filtered = allHistory.filter(h => !(h.id === item.id && h.userId.toLowerCase() === userId.toLowerCase()));
  filtered.unshift(newItem); // Add to top
  
  writeTable(KEYS.HISTORY, filtered);
  return newItem;
}

export function deleteHistoryItem(userId: string, id: string): void {
  const allHistory = readTable<DbHistoryItem>(KEYS.HISTORY);
  const filtered = allHistory.filter(h => !(h.id === id && h.userId.toLowerCase() === userId.toLowerCase()));
  writeTable(KEYS.HISTORY, filtered);
}

export function clearHistory(userId: string): void {
  const allHistory = readTable<DbHistoryItem>(KEYS.HISTORY);
  const filtered = allHistory.filter(h => h.userId.toLowerCase() !== userId.toLowerCase());
  writeTable(KEYS.HISTORY, filtered);
}
