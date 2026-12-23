const fs=require('fs'),vm=require('vm'),path=require('path');const m={exports:{}};
vm.runInNewContext(['terms','engine','viet'].map(f=>fs.readFileSync(path.join(__dirname,'../site',f+'.js'),'utf8')).join('\n'),{module:m});module.exports=m.exports;
