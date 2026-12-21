export type Config = { databaseUrl: string; aiProvider: 'fake'; emailProvider: 'fake'; sinkFile: string; hmacKey: string; hmacKeyId: string };
const need = (k: string): string => { const v = process.env[k]; if (!v) throw new Error(`Thiếu cấu hình ${k}`); return v; };
export function loadConfig(): Config {
  const ai = need('AI_PROVIDER'), em = need('EMAIL_PROVIDER');
  if (ai !== 'fake' || em !== 'fake') throw new Error('Khung cục bộ chỉ chạy với nhà cung cấp giả (AI_PROVIDER=fake, EMAIL_PROVIDER=fake)');
  return { databaseUrl: need('DATABASE_URL'), aiProvider: 'fake', emailProvider: 'fake', sinkFile: need('DURABLE_EVENT_SINK_FILE'), hmacKey: need('DURABLE_EVENT_HMAC_KEY'), hmacKeyId: need('DURABLE_EVENT_HMAC_KEY_ID') };
}
