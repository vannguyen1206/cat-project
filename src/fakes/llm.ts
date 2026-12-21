// AI giả: câu trả lời cố định, không gọi mạng, không tốn tiền.
export type LlmResult = { text: string; tokensIn: number; tokensOut: number; costUsd: number };
export async function fakeLlm(_prompt: string): Promise<LlmResult> { return { text: '(AI giả lập) Câu trả lời mẫu.', tokensIn: 10, tokensOut: 8, costUsd: 0 }; }
