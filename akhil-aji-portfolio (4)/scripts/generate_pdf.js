import fs from 'fs';
import path from 'path';

const sourcePdf = path.resolve('./Resume/Resume.Akhil Aji.pdf');
const publicDir = path.resolve('./public');
const targetResumeDir = path.join(publicDir, 'Resume');

// Create folders if they do not exist
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
if (!fs.existsSync(targetResumeDir)) {
  fs.mkdirSync(targetResumeDir, { recursive: true });
}

const targetPdf1 = path.join(publicDir, 'Akhil_Aji_Resume.pdf');
const targetPdf2 = path.join(targetResumeDir, 'Resume.Akhil Aji.pdf');

try {
  if (fs.existsSync(sourcePdf)) {
    fs.copyFileSync(sourcePdf, targetPdf1);
    fs.copyFileSync(sourcePdf, targetPdf2);
    console.log('Successfully copied exact uploaded Resume.Akhil Aji.pdf to public folder paths');
  } else {
    console.error('Source PDF /Resume/Resume.Akhil Aji.pdf not found!');
  }
} catch (err) {
  console.error('Error copying PDF file:', err);
}
