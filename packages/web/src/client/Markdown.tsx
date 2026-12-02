import DOMPurify from "dompurify";
import { marked } from "marked";
import { useMemo } from "react";

interface Props {
	source: string;
	className?: string;
}

/**
 * Renders a task section body as GitHub-flavoured markdown.
 * Line breaks are kept (breaks: true) so hand-wrapped plain text reads
 * the same as before; the HTML is sanitized before it reaches the DOM.
 */
export function Markdown({ source, className }: Props) {
	const html = useMemo(
		() => DOMPurify.sanitize(marked.parse(source, { gfm: true, breaks: true, async: false })),
		[source],
	);
	return (
		<div
			className={className ? `md ${className}` : "md"}
			// biome-ignore lint/security/noDangerouslySetInnerHtml: output is sanitized by DOMPurify
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
