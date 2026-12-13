// 示例章节，演示常用写法。有了真实内容后可以整篇替换。
export default {
  topics: [
    {
      id: 'format-text',
      title: '段落、重点与列表',
      body: <>
        <p>这是一段普通正文，<strong>重点概念</strong>这样加粗。每个知识点都有自己的锚点，可以直接链接到某一条。</p>
        <ul>
          <li>无序列表适合并列的要点。</li>
          <li>有先后顺序的步骤改用有序列表。</li>
        </ul>
        <ol>
          <li>第一步</li>
          <li>第二步</li>
        </ol>
      </>,
    },
    {
      id: 'format-quote',
      title: '引用与提示',
      body: <>
        <blockquote>引用原文、定义或规范条款时用这种样式。</blockquote>
        <p className="note">提示框用来写易错点或复习提醒。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'format-answer',
      title: '折叠的解答',
      question: <p>题目直接显示，解答默认收起，方便自测。</p>,
      solution: <p>点开之后才会看到这里的内容。</p>,
    },
  ],
};
