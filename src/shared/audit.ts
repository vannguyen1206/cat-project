export type AuditSink = (action: string, actorRef: string, targetRef: string) => Promise<void>;
let sink: AuditSink = async () => {};
export const setAuditSink = (s: AuditSink): void => { sink = s; };
export const audit: AuditSink = (a, b, c) => sink(a, b, c);
