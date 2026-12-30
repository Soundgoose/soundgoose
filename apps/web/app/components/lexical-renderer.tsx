import React from "react";
import {
  resolveCmsMediaUrl,
  type CmsMedia,
  type LexicalContent,
  type LexicalNode,
} from "../lib/cms";

// Lexical text format bitmask flags
const IS_BOLD = 1;
const IS_ITALIC = 1 << 1;
const IS_STRIKETHROUGH = 1 << 2;
const IS_UNDERLINE = 1 << 3;
const IS_CODE = 1 << 4;
const IS_SUBSCRIPT = 1 << 5;
const IS_SUPERSCRIPT = 1 << 6;

function renderTextNode(node: LexicalNode, key: string): React.ReactNode {
  let content: React.ReactNode = node.text ?? "";
  const format = typeof node.format === "number" ? node.format : 0;

  if (format & IS_CODE) {
    content = (
      <code
        key={`${key}-code`}
        className="rounded px-1.5 py-0.5 text-[0.9em]"
        style={{
          fontFamily: "var(--font-mono)",
          background: "var(--muted)",
          color: "var(--ink)",
        }}
      >
        {content}
      </code>
    );
  }
  if (format & IS_BOLD) {
    content = <strong key={`${key}-b`}>{content}</strong>;
  }
  if (format & IS_ITALIC) {
    content = <em key={`${key}-i`}>{content}</em>;
  }
  if (format & IS_UNDERLINE) {
    content = (
      <span key={`${key}-u`} className="underline underline-offset-4">
        {content}
      </span>
    );
  }
  if (format & IS_STRIKETHROUGH) {
    content = <s key={`${key}-s`}>{content}</s>;
  }
  if (format & IS_SUBSCRIPT) {
    content = <sub key={`${key}-sub`}>{content}</sub>;
  }
  if (format & IS_SUPERSCRIPT) {
    content = <sup key={`${key}-sup`}>{content}</sup>;
  }

  return <React.Fragment key={key}>{content}</React.Fragment>;
}

function renderNode(node: LexicalNode, key: string): React.ReactNode {
  if (!node) return null;

  if (node.type === "text") {
    return renderTextNode(node, key);
  }

  if (node.type === "linebreak") {
    return <br key={key} />;
  }

  const children = Array.isArray(node.children)
    ? node.children.map((child, idx) => renderNode(child, `${key}-${idx}`))
    : null;

  switch (node.type) {
    case "paragraph":
      return (
        <p
          key={key}
          className="text-[1.05rem] leading-[1.72]"
          style={{ color: "var(--secondary)" }}
        >
          {children}
        </p>
      );

    case "heading": {
      const tag = node.tag || "h2";
      if (tag === "h1" || tag === "h2") {
        return (
          <h2
            key={key}
            className="pt-6 text-[clamp(1.7rem,2.6vw,2.2rem)] font-normal leading-[1.15] tracking-[-0.02em]"
            style={{ fontFamily: "var(--serif)", color: "var(--ink)" }}
          >
            {children}
          </h2>
        );
      }
      if (tag === "h3") {
        return (
          <h3
            key={key}
            className="pt-4 text-[1.35rem] font-medium leading-[1.25] tracking-[-0.015em]"
            style={{ color: "var(--ink)" }}
          >
            {children}
          </h3>
        );
      }
      return (
        <h4
          key={key}
          className="pt-3 text-[1.1rem] font-semibold leading-[1.3]"
          style={{ color: "var(--ink)" }}
        >
          {children}
        </h4>
      );
    }

    case "list": {
      const isOrdered = node.listType === "number";
      const ListTag = isOrdered ? "ol" : "ul";
      return (
        <ListTag
          key={key}
          className={`space-y-2 pl-6 text-[1.03rem] leading-[1.68] ${
            isOrdered ? "list-decimal" : "list-disc"
          }`}
          style={{ color: "var(--secondary)" }}
        >
          {children}
        </ListTag>
      );
    }

    case "listitem":
      return <li key={key}>{children}</li>;

    case "quote":
      return (
        <blockquote
          key={key}
          className="border-l-2 pl-5 italic leading-[1.65]"
          style={{
            borderColor: "var(--blue)",
            color: "var(--ink)",
            fontFamily: "var(--serif)",
            fontSize: "1.35rem",
          }}
        >
          {children}
        </blockquote>
      );

    case "horizontalrule":
      return (
        <hr
          key={key}
          className="my-4 border-0 border-t"
          style={{ borderColor: "var(--line)" }}
        />
      );

    case "link":
    case "autolink": {
      const href = node.fields?.url || node.url || "#";
      const newTab = Boolean(node.fields?.newTab ?? node.newTab);
      const isSafe =
        href.startsWith("/") ||
        href.startsWith("#") ||
        /^https?:\/\//i.test(href) ||
        /^mailto:/i.test(href);
      if (!isSafe) return <React.Fragment key={key}>{children}</React.Fragment>;
      return (
        <a
          key={key}
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
          className="underline underline-offset-4 transition-opacity hover:opacity-80"
          style={{ color: "var(--blue)" }}
        >
          {children}
        </a>
      );
    }

    case "upload": {
      const media = node.value as CmsMedia | null | undefined;
      const src = resolveCmsMediaUrl(media);
      if (!src) return null;
      return (
        <figure key={key} className="my-4 space-y-2">
          <img
            src={src}
            alt={media?.alt || ""}
            className="w-full rounded-xl border object-cover"
            style={{ borderColor: "var(--line)" }}
          />
          {media?.alt && (
            <figcaption
              className="text-sm"
              style={{ color: "var(--secondary)" }}
            >
              {media.alt}
            </figcaption>
          )}
        </figure>
      );
    }

    default:
      if (!children || children.length === 0) return null;
      return <React.Fragment key={key}>{children}</React.Fragment>;
  }
}

export function LexicalRenderer({
  content,
}: {
  content?: LexicalContent | null;
}) {
  const nodes = content?.root?.children;
  if (!Array.isArray(nodes) || nodes.length === 0) {
    return null;
  }

  return (
    <div className="space-y-5">
      {nodes.map((node, idx) => renderNode(node, `node-${idx}`))}
    </div>
  );
}
