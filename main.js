const { program } = require('commander'); 
let fs = require('fs');

program
  .requiredOption('-i, --input <path>', 'file_read')
  .option('-o, --output <path>', 'file_write')
  .option('-d, --display', 'print')
  .option('-m, --mfo')
  .option('-n, --normal');

program.parse();

const options = program.opts(); 
let js_data;
let data;


if (!options.input) {console.error("Please, specify input file"); process.exit(1) }
else {
  if (fs.existsSync(options.input))
    {data = fs.readFileSync(options.input, 'utf8');
      js_data = JSON.parse(data);
     } 
  else { console.error("Cannot find input file"); process.exit(1) }
    }

if (options.output) 
    {fs.writeFileSync(options.output, data);
    console.log(' ');}

if(options.normal) {
  let filterd = js_data.filter(bank => bank.COD_STATE === 1);
  if (options.display) console.log(filterd);
}

if (options.display) console.log(js_data);