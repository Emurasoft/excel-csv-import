const { merge } = require('webpack-merge');
const common = require('./common');
const fs = require('fs');
const os = require('os');

module.exports = merge(common, {
	mode: 'development',
	devServer: {
		compress: true,
		port: 3000,
		historyApiFallback: true,
		server: {
			type: 'https',
			options: {
				key: fs.readFileSync(`${os.homedir()}/.office-addin-dev-certs/localhost.key`),
				cert: fs.readFileSync(`${os.homedir()}/.office-addin-dev-certs/localhost.crt`),
				ca: fs.readFileSync(`${os.homedir()}/.office-addin-dev-certs/ca.crt`),
			},
		},
	},
	output: {
		publicPath: '/excel-csv-import/',
	},
	entry: `${__dirname}/../index.tsx`,
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				// "typescript" is the 6.0 compatibility package, but ts-loader needs 7.1 or later
				use: [{ loader: 'ts-loader', options: { compiler: '@typescript/native' } }],
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader'],
			},
		],
	},
	devtool: 'eval-source-map',
});
