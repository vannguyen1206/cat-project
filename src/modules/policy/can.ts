// Cổng chính sách (design.md): khung mới chỉ có hành vi MẶC ĐỊNH TỪ CHỐI. Chưa có quy tắc nghiệp vụ.
export type Actor = { kind: 'guest' } | { kind: 'member' | 'expert' | 'admin'; id: string };
export type ResourceFacts = { type: string; ownerId?: string; scope?: 'private' | 'members' | 'internet'; status?: string; deletedAt?: string | null };
export function can(_actor: Actor, _action: string, _resource: ResourceFacts, _purpose?: string): boolean { return false; }
