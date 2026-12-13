import katex from 'katex';

// 行内公式：<Tex>{String.raw`\lambda`}</Tex>；独立公式块加 block。
export function Tex({ children, block = false }) {
  const html = { __html: katex.renderToString(children, { displayMode: block }) };
  return block
    ? <div className="tex-block" dangerouslySetInnerHTML={html} />
    : <span dangerouslySetInnerHTML={html} />;
}
