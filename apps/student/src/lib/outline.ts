import type { OutlineNode } from "@elearning/contracts";

export interface TopicRef {
  topic: OutlineNode;
  subject: OutlineNode;
  /** The topic's parent (usually its chapter); the subject itself for chapter-level leaves. */
  parent: OutlineNode;
}

/** Topics (leaf nodes) in syllabus order, with their subject and parent. */
export function topicsInOrder(subjects: OutlineNode[]): TopicRef[] {
  const out: TopicRef[] = [];
  const walk = (node: OutlineNode, subject: OutlineNode, parent: OutlineNode) => {
    if (node.children.length === 0 && node.kind !== "subject") out.push({ topic: node, subject, parent });
    for (const child of node.children) walk(child, subject, node);
  };
  for (const s of subjects) walk(s, s, s);
  return out;
}

/** True when a node has anything a student can read yet. */
export const hasLearning = (n: OutlineNode) => n.counts.lessons + n.counts.notes + n.counts.examples > 0;

/** Finds a node and the subject it belongs to, anywhere in a class's outline. */
export function locateNode(
  subjects: readonly OutlineNode[],
  id: string,
): { node: OutlineNode; subject: OutlineNode } | null {
  for (const subject of subjects) {
    const stack: OutlineNode[] = [subject];
    while (stack.length > 0) {
      const node = stack.pop() as OutlineNode;
      if (node.id === id) return { node, subject };
      stack.push(...node.children);
    }
  }
  return null;
}
