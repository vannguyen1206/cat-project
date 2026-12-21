// Giao diện cổng sự kiện tới `lifecycle` (design.md, Mô-đun và phụ thuộc). Mô-đun chủ gọi emit; lifecycle đăng ký bộ xử lý.
export type LifecycleEventType = 'delete' | 'revoke_consent' | 'narrow_scope' | 'lock_access' | 'suspend_expert' | 'restore_expert' | 'moderate_hide' | 'account_lock' | 'kb_revoke';
export type LifecycleEvent = { eventId: string; type: LifecycleEventType; targetRef: string; params: Record<string, string> };
export type LifecycleHandler = (e: LifecycleEvent) => Promise<void>;
let handler: LifecycleHandler | null = null;
export const registerLifecycleHandler = (h: LifecycleHandler): void => { handler = h; };
export async function emitLifecycleEvent(e: LifecycleEvent): Promise<void> {
  if (!handler) throw new Error('Chưa đăng ký bộ xử lý lifecycle');
  await handler(e);
}
