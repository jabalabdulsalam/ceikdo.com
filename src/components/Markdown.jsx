import ReactMarkdown from "react-markdown";

// eslint-disable-next-line no-unused-vars -- drop react-markdown's `node` prop so it doesn't reach the DOM
const styled = (Tag, className, extra) => ({ node, ...props }) => <Tag className={className} {...extra} {...props} />;

const components = {
  h2: styled("h2", "mb-3 mt-8 text-xl font-medium first:mt-0"),
  h3: styled("h3", "mb-2 mt-6 text-lg font-medium"),
  p: styled("p", "mb-4 last:mb-0"),
  ul: styled("ul", "mb-4 list-disc pl-6"),
  ol: styled("ol", "mb-4 list-decimal pl-6"),
  a: styled("a", "text-brand underline underline-offset-4", { target: "_blank", rel: "noopener noreferrer" }),
  blockquote: styled("blockquote", "mb-4 border-l-4 border-line pl-4 text-muted"),
  code: styled("code", "rounded bg-paper px-1 font-mono text-[0.9em]"),
  pre: styled("pre", "mb-4 overflow-x-auto rounded-xl bg-paper p-4 [&_code]:p-0"),
  img: styled("img", "my-4 border border-line", { loading: "lazy" }),
};

export default function Markdown({ children }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>;
}
