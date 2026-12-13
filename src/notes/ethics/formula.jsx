// 示例章节，演示公式和表格。有了真实内容后可以整篇替换。
import { Tex } from '../../Tex.jsx';

const t = String.raw;

export default {
  topics: [
    {
      id: 'formula-tex',
      title: '公式',
      body: <>
        <p>行内公式写成 <Tex>{t`E = mc^2`}</Tex>，独立公式单独占一行：</p>
        <Tex block>{t`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}`}</Tex>
      </>,
    },
    {
      id: 'formula-table',
      title: '表格',
      body: <div className="table">
        <table>
          <thead><tr><th>项目</th><th>写法</th></tr></thead>
          <tbody>
            <tr><td>行内公式</td><td><code>{'<Tex>{t`E = mc^2`}</Tex>'}</code></td></tr>
            <tr><td>独立公式</td><td><code>{'<Tex block>{t`...`}</Tex>'}</code></td></tr>
          </tbody>
        </table>
      </div>,
    },
  ],
};
