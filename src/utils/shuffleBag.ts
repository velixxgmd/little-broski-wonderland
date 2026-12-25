import type { EnvelopeMessage, EnvelopeMessageQueue } from '@/types/wonderland';

export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

export function createShuffledQueue(
  messages: readonly EnvelopeMessage[],
  avoidFirstId: string | null,
): string[] {
  const ids = messages.map((m) => m.id);
  if (ids.length <= 1) return ids;

  const shuffled = fisherYatesShuffle(ids);
  if (avoidFirstId && shuffled[0] === avoidFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (shuffled.length - 1));
    const temp = shuffled[0];
    shuffled[0] = shuffled[swapIdx];
    shuffled[swapIdx] = temp;
  }
  return shuffled;
}

export function isValidEnvelopeQueue(
  value: unknown,
  validIds: Set<string>,
): value is EnvelopeMessageQueue {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (!Array.isArray(obj.queue) || obj.queue.length !== validIds.size) return false;
  if (!obj.queue.every((id) => typeof id === 'string' && validIds.has(id))) return false;
  if (typeof obj.index !== 'number' || obj.index < 0 || obj.index > obj.queue.length) return false;
  if (obj.lastShownId !== null && typeof obj.lastShownId !== 'string') return false;
  if (!Array.isArray(obj.revealedIds)) return false;
  if (typeof obj.totalOpens !== 'number') return false;
  return true;
}

export function drawNextEnvelopeMessage(
  state: EnvelopeMessageQueue,
  messages: readonly EnvelopeMessage[],
): { message: EnvelopeMessage; nextState: EnvelopeMessageQueue; positionInCycle: number } {
  const messageMap = new Map(messages.map((m) => [m.id, m]));
  let queue = state.queue;
  let index = state.index;

  if (queue.length !== messages.length || index >= queue.length) {
    queue = createShuffledQueue(messages, state.lastShownId);
    index = 0;
  }

  const selectedId = queue[index];
  const message = messageMap.get(selectedId) ?? messages[0];
  const positionInCycle = index + 1;
  const revealedSet = new Set(state.revealedIds);
  revealedSet.add(message.id);

  const nextState: EnvelopeMessageQueue = {
    queue,
    index: index + 1,
    lastShownId: message.id,
    revealedIds: Array.from(revealedSet),
    totalOpens: state.totalOpens + 1,
  };

  return { message, nextState, positionInCycle };
}
