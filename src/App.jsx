import { courses, pagesOf } from './catalog.js';
import { contents } from './contents.js';

const href = (file) => './' + file;
const firstPage = (course) => pagesOf(course)[0];

function ChapterItems({ items, current, prefix = '' }) {
  return (
    <ol className="chapters">
      {items.map(({ key, file, name, children }, i) => {
        const number = prefix + (i + 1);
        const label = <><span className="num">{number}</span><span>{name}</span></>;
        if (children) {
          return (
            <li key={name}>
              <details className="group" open>
                <summary>{label}</summary>
                <ChapterItems items={children} current={current} prefix={number + '.'} />
              </details>
            </li>
          );
        }
        return (
          <li key={name}>
            {file
              ? <a href={href(file)} aria-current={key === current ? 'page' : undefined}>{label}</a>
              : <span className="todo">{label}<small>待补</small></span>}
          </li>
        );
      })}
    </ol>
  );
}

function Topics({ topics }) {
  return (
    <section id="notes">
      <h2>知识点</h2>
      {topics.map(({ id, title, body }) => (
        <section className="entry" id={id} key={id}>
          <h3>{title}</h3>
          {body}
        </section>
      ))}
    </section>
  );
}

function Exercises({ exercises }) {
  return (
    <section id="exercises">
      <h2>例题与案例</h2>
      {exercises.map(({ id, title, question, solution }) => (
        <section className="entry" id={id} key={id}>
          <h3>{title}</h3>
          {question}
          <details className="answer">
            <summary>解答</summary>
            {solution}
          </details>
        </section>
      ))}
    </section>
  );
}

export function App({ chapter }) {
  const course = courses.find((item) => pagesOf(item).some(({ key }) => key === chapter));
  const written = pagesOf(course);
  const index = written.findIndex(({ key }) => key === chapter);
  const previous = written[index - 1];
  const next = written[index + 1];
  const content = contents[chapter];
  if (!content) throw new Error(`章节 ${chapter} 没有在 src/contents.js 登记`);
  const { topics = [], exercises = [], embed } = content;

  return (
    <>
      <a className="skip" href="#content">跳到正文</a>
      <header className="topbar">
        <nav className="courses" aria-label="课程">
          {courses.filter(firstPage).map((item) => (
            <a key={item.name} href={href(firstPage(item).file)} aria-current={item === course ? 'true' : undefined}>{item.name}</a>
          ))}
        </nav>
        <nav className="sections" aria-label="本章导航">
          {topics.length > 0 && <a href="#notes">知识点</a>}
          {exercises.length > 0 && <a href="#exercises">例题</a>}
        </nav>
      </header>
      <div className="layout">
        <aside>
          <nav className="toc-wide" aria-label="章节目录">
            <p className="toc-title">目录</p>
            <ChapterItems items={course.chapters} current={chapter} />
          </nav>
          <details className="toc-narrow">
            <summary>目录</summary>
            <nav aria-label="章节目录"><ChapterItems items={course.chapters} current={chapter} /></nav>
          </details>
        </aside>
        {embed ? (
          <main id="content" className="embed" tabIndex="-1">
            <div className="embed-head">
              <h1>{written[index].name}</h1>
              <a href={embed} target="_blank" rel="noopener">单独打开</a>
            </div>
            <iframe src={embed} title={written[index].name} />
          </main>
        ) : (
          <main id="content" tabIndex="-1">
            <h1>{written[index].name}</h1>
            {topics.length + exercises.length === 0 && <p className="empty">这一章还没有内容。</p>}
            {topics.length > 0 && <Topics topics={topics} />}
            {exercises.length > 0 && <Exercises exercises={exercises} />}
            {(previous || next) && <nav className="pager" aria-label="章节切换">
              {previous && <a rel="prev" href={href(previous.file)}><small>上一章</small>{previous.name}</a>}
              {next && <a rel="next" href={href(next.file)}><small>下一章</small>{next.name}</a>}
            </nav>}
          </main>
        )}
      </div>
    </>
  );
}
