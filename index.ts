import { execSync } from 'child_process';
const inputFilePath = process.env.INPUT_FILE_PATH
const outputFilePath = process.env.OUTPUT_FILE_PATH

const tryToOpenPdfWithPassword = (password: string): boolean => {
  try {
    execSync(`qpdf --password=${password} --decrypt ${inputFilePath} ${outputFilePath}`)
    return true
  } catch (error) {
    return false
  }
}

const main = () => {
  const passwords: string[] = [];
  for (let password of passwords) {
      const success = tryToOpenPdfWithPassword(password);
      if (success) {
          console.log(`Password found: ${password}`);
          break;
      }
  }
};

main();