import { afterEach } from 'bun:test';
import { cleanup } from '@testing-library/react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(global as any).Office = {
	context: {},
	PlatformType: {
		PC: 0,
		OfficeOnline: 1,
		Mac: 2,
		iOS: 3,
		Android: 4,
		Universal: 5,
	},
};

// @ts-expect-error Simple mock
window.requestAnimationFrame = (cb) => cb();

// happy-dom gives a wrapping <label> to every button inside it, but the HTML spec gives it to the first one only.
// Without this, getByLabelText() also matches the "Clear selection" button of a Dropdown.
const getLabels = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'labels')!.get!;
Object.defineProperty(HTMLButtonElement.prototype, 'labels', {
	get(this: HTMLButtonElement): HTMLLabelElement[] {
		const labels: HTMLLabelElement[] = Array.from(getLabels.call(this));
		return labels.filter((label) => label.control === this);
	},
});

// All test files share one document, so remove rendered components after each test
afterEach(cleanup);
