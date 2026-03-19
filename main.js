const { program } = require('commander');
const fs = require('fs');

program
  .requiredOption('-i, --input <path>', 'file_read')
  .option('-o, --output <path>', 'file_write')
  .option('-d, --display', 'print')
  .option('-m, --mfo')
  .option('-n, --normal');

try {
  program.parse();
} catch (err) {
  console.error("Please, specify input file", err.message);
  process.exit(1);
}

const options = program.opts();
let js_data;
let data;


if (fs.existsSync(options.input)) {
  data = fs.readFileSync(options.input, 'utf8');
  try {
    js_data = JSON.parse(data);
  } catch (err) {
    console.error("invalid json file", err.message);
    process.exit(1);
  }
}
else { console.error("Cannot find input file"); process.exit(1) }

let resultData = js_data;

if (options.normal) {
  resultData = js_data.filter(bank => bank.COD_STATE === 1);
}

let finalResult = "";

for (const bank of resultData) {
  let line = "";
  if (options.mfo) {
    line += bank.MFO + " ";
  }
  line += bank.FULLNAME;
  finalResult += line + "\n";
}

if (options.display) {
  console.log(finalResult);
}
if (options.output) {
  fs.writeFileSync(options.output, finalResult);
  console.log('Data was successfully written');
}