/**
 * Fisher-Yates shuffle returning a new array without mutating the original.
 */
export function shuffleArray<T>(input: readonly T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffle an array ensuring the result differs from the original order when length >= 2.
 */
export function shuffleDifferent<T>(input: readonly T[]): T[] {
  if (input.length < 2) return [...input];
  let result = shuffleArray(input);
  let guard = 0;
  while (
    guard < 8 &&
    result.every((item, idx) => item === input[idx])
  ) {
    result = shuffleArray(input);
    guard += 1;
  }
  return result;
}

export function getEvaluationInfo(percentage: number): {
  label: string;
  description: string;
  tone: 'excellent' | 'verygood' | 'good' | 'fair' | 'retry';
} {
  if (percentage >= 90) {
    return {
      label: 'ดีเยี่ยม',
      description: 'เข้าใจเนื้อหาอย่างลึกซึ้งและแม่นยำ ยอดเยี่ยมมาก!',
      tone: 'excellent',
    };
  }
  if (percentage >= 80) {
    return {
      label: 'ดีมาก',
      description: 'ทำได้ดีมาก เข้าใจประเด็นสำคัญได้อย่างชัดเจน',
      tone: 'verygood',
    };
  }
  if (percentage >= 70) {
    return {
      label: 'ดี',
      description: 'ผ่านเกณฑ์อย่างน่าชื่นชม สามารถทบทวนเพื่อเพิ่มความแม่นยำได้',
      tone: 'good',
    };
  }
  if (percentage >= 50) {
    return {
      label: 'พอใช้',
      description: 'ผ่านเกณฑ์พื้นฐาน แนะนำให้ทบทวนเนื้อหาบางส่วนเพิ่มเติม',
      tone: 'fair',
    };
  }
  return {
    label: 'ควรปรับปรุง',
    description: 'ลองกลับไปเรียนทบทวนบทเรียนอีกครั้ง แล้วกลับมาทำใหม่นะ',
    tone: 'retry',
  };
}
