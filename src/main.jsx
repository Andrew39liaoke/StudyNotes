import 'katex/dist/katex.min.css';
import './styles.css';

// 只有本地开发时才在浏览器里渲染；线上页面在构建时已经生成好，不带 React。
if (import.meta.env.DEV) {
  import('./entry-client.jsx');
}
