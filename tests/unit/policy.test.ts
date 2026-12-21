import { it, expect } from 'vitest';
import { can } from '@/modules/policy';
it('mặc định từ chối (chưa có quy tắc nghiệp vụ)', () => { expect(can({ kind: 'guest' }, 'read', { type: 'post', scope: 'internet' })).toBe(false); });
