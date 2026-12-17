import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MarkdownPreview from './MarkdownPreview';

describe('MarkdownPreview', () => {
	it('renders inline code spans as inline chips, not syntax-highlighted blocks', () => {
		render(<MarkdownPreview content={'run `bun test` now'} />);

		const code = screen.getByText('bun test');
		expect(code.closest('pre')).toBeNull();
		expect(code.closest('div.terminal-wrapper')).toBeNull();
	});

	it('keeps fenced code blocks as syntax-highlighted blocks', () => {
		const { container } = render(<MarkdownPreview content={'```\nplain block\n```'} />);

		expect(container.querySelector('div.terminal-wrapper pre')).not.toBeNull();
	});

	it('keeps language-tagged fenced blocks with their language', () => {
		const { container } = render(<MarkdownPreview content={'```js\nconst x = 1;\n```'} />);

		expect(container.querySelector('pre.terminal-code')).not.toBeNull();
	});

	it('does not split paragraphs around inline code inside table cells', () => {
		render(
			<MarkdownPreview content={'| A | B |\n|---|---|\n| before `x.tsx:1-2` after | cell |'} />,
		);

		const code = screen.getByText('x.tsx:1-2');
		expect(code.closest('pre')).toBeNull();
	});
});
