# StudyNotes

课程学习笔记，左侧目录、右侧正文的静态网站。推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages。

## 本地运行

需要 Node.js 24。

    npm install
    npm run dev                        # 边改边看
    npm run build && npm run preview   # 查看构建后的静态页面

## 新增一章

1. `src/notes/<课程>/<章节>.jsx`：写内容，格式见[规范文档](笔记网站搭建规范.md)。
2. `src/contents.js`：登记这份内容。
3. `<章节>.html`：复制一份已有的外壳，改 `<title>` 和 `data-chapter`。
4. `src/catalog.js`：在对应课程的 `chapters` 里加一条。

章节顺序、编号和上一章/下一章都按 `src/catalog.js` 的顺序生成。只写 `name` 的章节显示为"待补"，写 `children` 的是子目录。新增一门课就在 `courses` 里加一项。
