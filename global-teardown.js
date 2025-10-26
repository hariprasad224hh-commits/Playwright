const generateExcelReport = require('./JsonToExcel');

module.exports = async () => {
  console.log('📦 Running global teardown...');
  generateExcelReport(); // Automatically generate Excel from JSON
};




// const fs = require('fs');
// const path = require('path');
// const archiver = require('archiver');
// const nodemailer = require('nodemailer');

// const zipFilePath = path.join(__dirname, 'test-results.zip');
// const testResultsFolder = path.join(__dirname, 'test-results');

// async function globalTeardown() {
//     if (!fs.existsSync(testResultsFolder)) {
//         console.log('❌ No test-results folder to zip.');
//         return;
//     }

//     console.log('📦 Zipping test-results folder...');

//     await new Promise((resolve, reject) => {
//         const output = fs.createWriteStream(zipFilePath);
//         const archive = archiver('zip', { zlib: { level: 9 } });

//         output.on('close', () => {
//             console.log(`✅ Zipped ${archive.pointer()} bytes to test-results.zip`);
//             resolve();
//         });

//         archive.on('error', reject);

//         archive.pipe(output);
//         archive.directory(testResultsFolder, false);
//         archive.finalize();
//     });

//     //   console.log('📧 Sending email...');

//     //   // 🔐 Replace with your real credentials
//     //   const transporter = nodemailer.createTransport({
//     //     service: 'gmail',
//     //     auth: {
//     //       user: 'hariprasad224.hh@gmail.com',
//     //       pass: 'xpmm ihwu awtj hmci'
//     //     }
//     //   });

//     //   const mailOptions = {
//     //     from: 'hariprasad224.hh@gmail.com',
//     //     to: 'hariprasadkunasani1@gmail.com',
//     //     subject: '📩 Playwright Test Results',
//     //     text: 'Please find attached the zipped test-results.',
//     //     attachments: [
//     //       {
//     //         filename: 'test-results.zip',
//     //         path: zipFilePath
//     //       }
//     //     ]
//     //   };

//     //   try {
//     //     const info = await transporter.sendMail(mailOptions);
//     //     console.log('✅ Email sent:', info.response);
//     //   } catch (err) {
//     //     console.error('❌ Failed to send email:', err.message);
//     //   }

//     console.log('📧 Sending email...');

//     const filePath = path.join(testResultsFolder, 'sorted-report.json');

//     const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//             user: 'hariprasad224.hh@gmail.com',
//             pass: ''  // replace with your actual app password
//         }
//     });

//     const mailOptions = {
//         from: 'hariprasad224.hh@gmail.com',
//         to: '',
//         subject: '📩 Playwright Test Results - Page Load Times',
//         text: 'Please find attached the page-load-times.json file.',
//         attachments: [
//             {
//                 filename: 'sorted-report.json',
//                 path: filePath
//             }
//         ]
//     };

//     try {
//         const info = await transporter.sendMail(mailOptions);
//         console.log('✅ Email sent:', info.response);
//     } catch (err) {
//         console.error('❌ Failed to send email:', err.message);
//     }

//     // 🧹 Optional: delete zip after sending
//     fs.unlinkSync(zipFilePath);
//     console.log('🧹 Deleted test-results.zip');
// }

// module.exports = globalTeardown;
