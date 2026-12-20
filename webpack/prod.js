const { merge } = require('webpack-merge');
const common = require('./common');

module.exports = merge(common, {
	mode: 'production',
	output: {
		path: `${__dirname}/../build`,
	},
	entry: ['@babel/polyfill', `${__dirname}/../index.tsx`],
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				use: [
					'babel-loader',
					// "typescript" is the 6.0 compatibility package, but ts-loader needs 7.1 or later
					{ loader: 'ts-loader', options: { compiler: '@typescript/native' } },
				],
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader'],
			},
		],
	},
	devtool: 'source-map', // source-map gets the most accurate traces
	optimization: {
		// Temporary: webpack 5.114's built-in minifier breaks react-dom, which leaves the page blank
		minimize: false,
	},
});
