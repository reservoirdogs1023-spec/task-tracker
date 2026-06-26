const PRIORITY_RANK = { high: 0, mid: 1, low: 2 };

// CLAUDE.md の区分: 継続中(doing) を最優先、次に期日ベース（本日/持ち越し）。
export function categoryOf(task, today) {
  if (task.state === 'doing') return '継続中';
  if (!task.due_date) return null;
  if (task.due_date === today) return '本日';
  if (task.due_date < today) return '持ち越し';
  return null; // 未来の期日は区分なし
}

export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    const pa = PRIORITY_RANK[a.priority] ?? 3;
    const pb = PRIORITY_RANK[b.priority] ?? 3;
    if (pa !== pb) return pa - pb;
    const da = a.due_date ?? '9999-99-99';
    const db = b.due_date ?? '9999-99-99';
    return da < db ? -1 : da > db ? 1 : 0;
  });
}
