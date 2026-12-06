const fs = require('fs');
const os = require('os');
const path = require('path');
const axios = require('axios');

// Copies a Swipes lesson video from Google Drive onto the website's own
// hosting, so lessons play from https://upskale.co/videos/swipes/<name>.
// Only link-shared Drive files can be fetched. Admin-only (see the route).
// On Hostinger the API's HOME is .../domains/api.upskale.co, so take the account
// folder (everything before /domains/) and point at the main site's public_html.
const ACCOUNT_DIR = os.homedir().split(`${path.sep}domains${path.sep}`)[0];
const VIDEO_DIR = process.env.SWIPES_VIDEO_DIR
    || path.join(ACCOUNT_DIR, 'domains', 'upskale.co', 'public_html', 'videos', 'swipes');
const PUBLIC_BASE = 'https://upskale.co/videos/swipes/';
const MAX_BYTES = 300 * 1024 * 1024;

const DRIVE_ID = /^[A-Za-z0-9_-]{20,80}$/;
const SAFE_NAME = /^[a-z0-9][a-z0-9-]{0,80}\.mp4$/;

const importDriveVideo = async (driveId, name) => {
    if (!DRIVE_ID.test(driveId || '')) throw new Error('Invalid Drive file id.');
    if (!SAFE_NAME.test(name || '')) throw new Error('Name must be lowercase letters, numbers and dashes, ending in .mp4');

    fs.mkdirSync(VIDEO_DIR, { recursive: true });
    const finalPath = path.join(VIDEO_DIR, name);
    const tempPath = `${finalPath}.part`;

    const res = await axios.get('https://drive.usercontent.google.com/download', {
        params: { id: driveId, export: 'download', confirm: 't' },
        responseType: 'stream',
        maxRedirects: 5,
        timeout: 120000
    });
    const type = String(res.headers['content-type'] || '');
    if (!type.startsWith('video/') && !type.startsWith('application/octet-stream')) {
        res.data.destroy();
        throw new Error(`Drive did not return a video (got ${type || 'unknown'}). Is the file shared by link?`);
    }

    await new Promise((resolve, reject) => {
        let bytes = 0;
        const out = fs.createWriteStream(tempPath);
        res.data.on('data', (chunk) => {
            bytes += chunk.length;
            if (bytes > MAX_BYTES) res.data.destroy(new Error('Video is larger than 300 MB.'));
        });
        res.data.on('error', (err) => { out.destroy(); reject(err); });
        out.on('error', reject);
        out.on('finish', resolve);
        res.data.pipe(out);
    }).catch((err) => {
        fs.rmSync(tempPath, { force: true });
        throw err;
    });

    fs.renameSync(tempPath, finalPath);
    return { url: PUBLIC_BASE + name, bytes: fs.statSync(finalPath).size, dir: VIDEO_DIR };
};

module.exports = { importDriveVideo };
