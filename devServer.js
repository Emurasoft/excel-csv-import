import { readdirSync, readFileSync } from 'fs';
import { homedir } from 'os';
import index from './index.html';

const base = '/excel-csv-import/';
const certs = `${homedir()}/.office-addin-dev-certs`;
const staticDirectory = `${import.meta.dir}/static`;

const routes = { [base]: index };
// One route per file, so a request cannot reach files outside the static directory
for (const name of readdirSync(staticDirectory)) {
	routes[`${base}static/${name}`] = () => new Response(Bun.file(`${staticDirectory}/${name}`));
}

Bun.serve({
	port: 3000,
	hostname: 'localhost',
	development: true,
	tls: {
		key: readFileSync(`${certs}/localhost.key`),
		cert: readFileSync(`${certs}/localhost.crt`),
	},
	routes,
});

console.log(`Serving https://localhost:3000${base}`);
