const fs = require('fs')
const path = require('path')

const UPLOADS_DIR = path.join(__dirname, '../../database/uploads');

/**
 * Saves a base64 image string to the disk.
 * @param {string} base64String The image in base64 format.
 * @param {string} subDir The subdirectory within uploads (e.g. 'camera-pics').
 * @returns {string} The relative path to the saved file.
 */
function saveBase64Image(base64String, subDir) {
  if (!base64String || typeof base64String !== 'string') return null;

  // Extract content type and base64 data
  const matches = base64String.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);

  if (!matches || matches.length !== 3) {
    // If it's not a standard data URI, we might have issues, but let's try to handle it
    return null;
  }

  const extension = matches[1] === 'jpeg' ? 'png' : matches[1]
  const data = matches[2]
  const buffer = Buffer.from(data, 'base64')

  const fileName = `img_${Date.now()}_${Math.floor(Math.random() * 1000)}.${extension}`
  const relativePath = path.join(subDir, fileName)
  const fullPath = path.join(UPLOADS_DIR, relativePath)

  // Ensure subdirectory exists
  const dirPath = path.dirname(fullPath)
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }

  fs.writeFileSync(fullPath, buffer)
  // Return path formatted for web (with forward slashes)
  return `/uploads/${subDir}/${fileName}`.replace(/\\/g, '/')
}

module.exports = {
  saveBase64Image,
}
