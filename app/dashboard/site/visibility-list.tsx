"use client";

import { useState } from "react";

import { setContentVisible } from "@/actions/site.action";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

type Props = {
  groups: { title: string; items: { key: string; label: string }[] }[];
  hidden: string[];
};

const without = (set: ReadonlySet<string>, key: string) => new Set([...set].filter((k) => k !== key));
const withKey = (set: ReadonlySet<string>, key: string) => new Set([...set, key]);

export default function VisibilityList({ groups, hidden: initial }: Props) {
  const [hidden, setHidden] = useState<ReadonlySet<string>>(() => new Set(initial));
  const [saving, setSaving] = useState<ReadonlySet<string>>(() => new Set());
  const [message, setMessage] = useState("");

  async function change(key: string, label: string, visible: boolean) {
    const apply = (show: boolean) =>
      setHidden((current) => (show ? without(current, key) : withKey(current, key)));

    apply(visible);
    setSaving((current) => withKey(current, key));
    setMessage("");
    const result = await setContentVisible(key, visible).catch(() => ({
      success: false as const,
      error: "Not saved. Check your connection and try again.",
    }));
    setSaving((current) => without(current, key));
    if (!result.success) apply(!visible);
    setMessage(result.success ? `${label}: ${visible ? "shown" : "hidden"}.` : `${label}: ${result.error}`);
  }

  return (
    <div className="space-y-4">
      <p role="status" className="min-h-5 text-sm">
        {message}
      </p>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {groups.map((group) => (
          <Card key={group.title}>
            <CardHeader>
              <CardTitle>{group.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {group.items.map(({ key, label }) => (
                <label key={key} className="flex cursor-pointer items-start gap-3 rounded-md py-1.5 text-sm">
                  <Checkbox
                    className="mt-0.5"
                    checked={!hidden.has(key)}
                    disabled={saving.has(key)}
                    onCheckedChange={(checked) => change(key, label, checked === true)}
                  />
                  <span className={hidden.has(key) ? "text-muted-foreground line-through" : ""}>{label}</span>
                </label>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
