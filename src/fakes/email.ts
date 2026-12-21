export const outbox: { to: string; subject: string }[] = [];
export async function fakeSendEmail(to: string, subject: string): Promise<void> { outbox.push({ to, subject }); }
