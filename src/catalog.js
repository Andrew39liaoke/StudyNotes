// 全站目录的唯一数据源。左侧目录、编号、上一章/下一章、构建入口都由这里生成。
//
// courses：每门课一项，顶栏按顺序显示。
// chapters：key  章节标识，全站唯一，与 html 外壳里的 data-chapter 一致
//           file 对应的 html 文件；不写 key 和 file 就显示为灰色"待补"
//           name 目录里显示的标题
export const courses = [
  {
    name: 'SLAM',
    chapters: [
      { key: 'slam-overview', file: 'index.html', name: '概述' },
    ],
  },
  {
    name: 'Agent',
    chapters: [
      { key: 'agent-overview', file: 'agent-overview.html', name: '概述' },
    ],
  },
];

export const pages = courses.flatMap(({ chapters }) => chapters.filter(({ file }) => file));
