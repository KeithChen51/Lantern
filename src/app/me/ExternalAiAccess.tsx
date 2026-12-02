"use client";

import { Icon } from "@iconify/react";
import { useId, useRef, useState } from "react";
import { lighthouseIcons } from "@/components/ui/lighthouse-icons";
import { LhButton, LhPanel, LhTextArea } from "@/components/ui/lighthouse-primitives";

export function ExternalAiAccess({ prompt }: { prompt?: string }) {
  const titleId = useId();
  const details = useRef<HTMLDetailsElement>(null);
  const promptText = useRef<HTMLTextAreaElement>(null);
  const [feedback, setFeedback] = useState("");

  async function copyPrompt() {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setFeedback("已复制。粘贴到 AI 客户端即可开始安装。");
    } catch {
      if (details.current) details.current.open = true;
      promptText.current?.focus();
      promptText.current?.select();
      setFeedback("剪贴板不可用。请手动复制已选中的提示词。");
    }
  }

  return (
    <LhPanel aria-labelledby={titleId} className="@container overflow-hidden">
      <div className="flex flex-col gap-4 p-5 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-6 @xl:px-6">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-[var(--lh-control-radius)] bg-primary-soft text-primary-text" aria-hidden="true">
            <Icon icon={lighthouseIcons.hermit} className="size-5" />
          </span>
          <div className="min-w-0 space-y-1">
            <h2 id={titleId} className="text-[length:var(--title-card)] font-[var(--weight-bold)] leading-[var(--leading-lead)] text-ink">
              在其他 AI 中使用路引
            </h2>
            <p className="text-[length:var(--type-control)] leading-[var(--leading-body)] text-muted">
              在 DSH 等 AI 客户端查阅灯塔最新发布的资料。
            </p>
          </div>
        </div>
        {prompt && (
          <LhButton type="button" variant="secondary" className="w-full @xl:w-auto" onClick={copyPrompt}>
            复制安装提示词
          </LhButton>
        )}
      </div>
      {prompt ? (
        <>
          <p role="status" className={feedback ? "px-5 pb-4 text-[length:var(--type-label)] text-muted @xl:px-6" : "sr-only"}>{feedback}</p>
          <details ref={details} className="group border-t border-line bg-surface-quiet">
            <summary className="flex min-h-11 cursor-pointer list-none items-center px-5 py-2 text-[length:var(--type-control)] font-[var(--weight-bold)] text-primary-text underline-offset-4 hover:underline focus-visible:-outline-offset-2 @xl:px-6 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">展开安装提示词</span>
              <span className="hidden group-open:inline">收起安装提示词</span>
            </summary>
            <div className="space-y-3 px-5 pt-1 pb-5 @xl:px-6">
              <p className="text-[length:var(--type-control)] leading-[var(--leading-body)] text-muted">
                客户端需支持 Skill 和 MCP。首次使用时，按提示在灯塔确认账号并批准读取。
              </p>
              <LhTextArea ref={promptText} aria-label="安装提示词" readOnly value={prompt} rows={5}
                className="text-[length:var(--type-control)] leading-[var(--leading-body)]" />
            </div>
          </details>
        </>
      ) : (
        <p className="border-t border-line bg-surface-quiet px-5 py-3 text-[length:var(--type-control)] leading-[var(--leading-body)] text-muted @xl:px-6">
          请通过灯塔的 HTTPS 站点登录员工或经销商账号后完成接入。
        </p>
      )}
    </LhPanel>
  );
}
