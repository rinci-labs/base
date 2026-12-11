import { ToggleGroup } from "@rinci-labs/ui";
import { useEffect, useState } from "react";
import { FRAMEWORKS, type FrameworkId } from "../lib/frameworks";

const STORAGE_KEY = "rinci-framework";
const listeners = new Set<(id: FrameworkId) => void>();

function isFrameworkId(value: unknown): value is FrameworkId {
  return FRAMEWORKS.some((framework) => framework.id === value);
}

/** The reader's framework, remembered and kept in sync across every switcher on the page. */
export function useFramework() {
  const [id, setId] = useState<FrameworkId>("react");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isFrameworkId(saved)) setId(saved);
    listeners.add(setId);
    return () => {
      listeners.delete(setId);
    };
  }, []);

  const select = (next: FrameworkId) => {
    localStorage.setItem(STORAGE_KEY, next);
    for (const listener of listeners) listener(next);
  };

  const framework =
    FRAMEWORKS.find((entry) => entry.id === id) ?? FRAMEWORKS[0];

  return [framework, select] as const;
}

export function FrameworkSwitch({ className }: { className?: string }) {
  const [framework, select] = useFramework();

  return (
    <ToggleGroup
      variant="segmented"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={[framework.id]}
      onSelectionChange={(keys) => {
        const [first] = keys;
        if (isFrameworkId(first)) select(first);
      }}
      aria-label="Framework"
      {...(className ? { className } : {})}
    >
      {FRAMEWORKS.map((entry) => (
        <ToggleGroup.Item key={entry.id} id={entry.id} size="sm">
          {entry.name}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup>
  );
}
