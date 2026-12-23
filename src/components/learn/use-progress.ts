"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getVisitorId, postJSON } from "@/lib/visitor";

type ByModule = Record<string, { done: number; lessonIds: string[] }>;

export function useProgress() {
  const visitor = useMemo(() => getVisitorId(), []);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [byModule, setByModule] = useState<ByModule>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(`/api/progress?sessionKey=${encodeURIComponent(visitor)}`)
      .then((r) => r.json())
      .then((d: { ok?: boolean; completedLessonIds?: string[]; byModule?: ByModule }) => {
        if (!alive || !d.ok) return;
        setCompleted(new Set<string>(d.completedLessonIds ?? []));
        setByModule(d.byModule ?? {});
      })
      .catch(() => undefined)
      .finally(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [visitor]);

  const toggle = useCallback(
    async (lessonId: string, moduleId: string) => {
      const willComplete = !completed.has(lessonId);

      setCompleted((prev) => {
        const next = new Set(prev);
        if (willComplete) next.add(lessonId);
        else next.delete(lessonId);
        return next;
      });
      setByModule((prev) => {
        const cur = prev[moduleId] ?? { done: 0, lessonIds: [] as string[] };
        const has = cur.lessonIds.includes(lessonId);
        let done = cur.done;
        let lessonIds = cur.lessonIds;
        if (willComplete && !has) {
          done += 1;
          lessonIds = [...lessonIds, lessonId];
        } else if (!willComplete && has) {
          done = Math.max(0, done - 1);
          lessonIds = lessonIds.filter((x) => x !== lessonId);
        }
        return { ...prev, [moduleId]: { done, lessonIds } };
      });

      try {
        await postJSON("/api/progress", { sessionKey: visitor, lessonId, moduleId, completed: willComplete });
      } catch {
        // Reconcile with the server on failure.
        try {
          const d = await fetch(`/api/progress?sessionKey=${encodeURIComponent(visitor)}`).then((r) => r.json());
          if (d.ok) {
            setCompleted(new Set<string>(d.completedLessonIds ?? []));
            setByModule(d.byModule ?? {});
          }
        } catch {
          /* offline — keep optimistic UI */
        }
      }
    },
    [completed, visitor]
  );

  return { completed, byModule, loaded, toggle, visitor };
}
