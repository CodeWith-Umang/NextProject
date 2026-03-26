import * as fs from 'fs';
import * as path from 'path';

export function deleteFile(filePath: string) {
  try {
    const fullPath = path.resolve(filePath);

    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log('File deleted:', fullPath);
    } else {
      console.log('File not found:', fullPath);
    }
  } catch (error) {
    console.log('Error deleting file:', error);
  }
}
