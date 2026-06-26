// anonキーで作成した supabase-js クライアントを受け取り、Web に必要な2操作だけ提供する。
export function createTaskBackend(supabaseClient) {
  // open タスクを取得
  const listOpen = async () => {
    const { data, error } = await supabaseClient
      .from('tasks').select('*').eq('status', 'open');
    if (error) throw new Error(error.message);
    return data || [];
  };

  // 完了にする（SECURITY DEFINER 関数 complete_task 経由。status='open' のみ done に更新）
  const complete = async (id) => {
    const { error } = await supabaseClient.rpc('complete_task', { task_id: id });
    if (error) throw new Error(error.message);
  };

  return { listOpen, complete };
}
