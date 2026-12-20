import Export from './Export';
import * as React from 'react';
import { ExportOptions, NewlineSequence } from '../parser';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { reducer } from '../reducer';
import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, mock, test } from 'bun:test';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { init, useAppDispatch } from '../action';

function Initializer({ children }: { children: React.ReactNode }): React.ReactNode {
	void useAppDispatch()(init());
	return children;
}

function ExportWithContext({ store }: { store: any }): React.ReactNode {
	return (
		<MemoryRouter>
			<Provider store={store}>
				<Initializer>
					<Export />
				</Initializer>
			</Provider>
		</MemoryRouter>
	);
}

describe('Export', () => {
	test('export', async () => {
		window.localStorage.clear();
		window.localStorage.setItem('app-firstVisit', 'false');

		const parser = {
			init: mock(),
			csvStringAndName: mock(() => Promise.resolve({ string: 'export result', name: '' })),
		};

		const store = configureStore({
			reducer,
			middleware: (getDefaultMiddleware) =>
				getDefaultMiddleware({
					thunk: {
						extraArgument: { parser },
					},
				}),
		});

		const wrapper = render(<ExportWithContext store={store} />);

		await userEvent.click(wrapper.getByLabelText('Delimiter'));
		await userEvent.click(wrapper.getByText('Tab'));

		await userEvent.click(wrapper.getByLabelText('Newline sequence'));
		await userEvent.click(wrapper.getByText('LF'));

		await userEvent.click(wrapper.getByText('Export to CSV'));

		const expected: ExportOptions = {
			delimiter: '\t',
			newline: NewlineSequence.LF,
		};

		expect(parser.csvStringAndName).toHaveBeenCalledWith(expected, expect.any(Function));

		expect(wrapper.queryByText('export result')).not.toBeNull();
	});
});
