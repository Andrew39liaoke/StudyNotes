// 全站目录的唯一数据源。左侧目录、编号、上一章/下一章、构建入口都由这里生成。
//
// courses：每门课一项，顶栏按顺序显示。
// chapters：key  章节标识，全站唯一，与 html 外壳里的 data-chapter 一致
//           file 对应的 html 文件；不写 key 和 file 就显示为灰色"待补"
//           name 目录里显示的标题
//           children 子章节。写了它，这一项就是可折叠的目录，自己不写 key 和 file
export const courses = [
  {
    name: 'SLAM',
    chapters: [
      {
        name: '原理学习',
        children: [
          { key: 'slam-vio-lidar-pointcloud', file: 'index.html', name: '点云生成与位姿补偿原理' },
        ],
      },
      {
        name: '多楼层导航建图设计',
        children: [
          { key: 'slam-sandbox-picking', file: 'slam-sandbox-picking.html', name: '沙盘选点设计' },
        ],
      },
    ],
  },
  {
    name: 'Agent',
    chapters: [
      { key: 'agent-overview', file: 'agent-overview.html', name: '概述' },
    ],
  },
];

// 一门课里所有能打开的页面，按目录顺序排列
export const pagesOf = ({ chapters }) => chapters.flatMap((item) => item.children ?? item).filter(({ file }) => file);

export const pages = courses.flatMap(pagesOf);
