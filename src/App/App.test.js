import { render, screen } from '@testing-library/react';
import App from './App';

test('渲染三种跨组件通信示例标题', () => {
  render(<App />);
  const headings = Array.from(document.querySelectorAll('h3')).map((el) => el.textContent);
  expect(headings.join(' ')).toMatch(/父子组件/);
  expect(headings.join(' ')).toMatch(/兄弟组件/);
  expect(headings.join(' ')).toMatch(/全局发布订阅/);
  expect(screen.getByText(/父组件状态/)).toBeInTheDocument();
});
