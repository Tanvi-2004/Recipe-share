import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '../../public/uploads');
fs.mkdirSync(uploadDir, { recursive: true });


const storage = multer.diskStorage({
destination: function (req, file, cb) {
cb(null, uploadDir);
},
filename: function (req, file, cb) {
const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
const ext = path.extname(file.originalname) || '.jpg';
cb(null, `${unique}${ext}`);
}
});


function fileFilter(req, file, cb) {
if (!file.mimetype.startsWith('image/')) {
return cb(new Error('Only image files are allowed!'));
}
cb(null, true);
}


export const upload = multer({ storage, fileFilter, limits: { fileSize: 4 * 1024 * 1024 } });