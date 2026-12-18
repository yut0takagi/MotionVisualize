import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('骨格解析の画面を描画できる', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: '骨格解析アプリケーション' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: '画像解析' })).toBeInTheDocument();
});
