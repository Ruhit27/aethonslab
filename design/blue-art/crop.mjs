import sharp from "sharp";
import fs from "node:fs";
const S=import.meta.dirname,O=process.argv[2];
const T="diary sales inbox routes shop stock".split(" "),P="stops book chat home shift job".split(" ");
(async()=>{fs.mkdirSync(O+"/screens",{recursive:true});fs.mkdirSync(O+"/art",{recursive:true});
for(const n of T)await sharp(S+"/scr/"+n+".png").extract({left:0,top:0,width:1200,height:860}).resize(1000).webp({quality:80}).toFile(O+"/screens/"+n+".webp");
for(const n of P)await sharp(S+"/scr/"+n+".png").extract({left:0,top:0,width:420,height:800}).webp({quality:82}).toFile(O+"/screens/"+n+".webp");
for(const f of fs.readdirSync(S+"/out")){const n=f.slice(0,-4),m=await sharp(S+"/out/"+f).metadata();const w=/^s\d$/.test(n)?200:["people","globe","steps","quote","web","mobile","ai","wheel"].includes(n)?Math.min(m.width,1000):640;await sharp(S+"/out/"+f).resize(w).webp({quality:82,alphaQuality:90}).toFile(O+"/art/"+n+".webp");}
})();
