'use strict';
/* The weaving chart is read from the same woven swatch as the loom.
   6 warp ends and 28 weft picks per cm on 142 x 223 cm. One run is
   one continuous length of a colour, between two returns of the weft. */
window.pirotChart=function(image){
 const cols=852,rows=6244,width=1.42,length=2.23,pitch=length/rows;
 const sheet=document.createElement('canvas'),h=1338;
 sheet.width=cols;sheet.height=h;
 const ctx=sheet.getContext('2d',{willReadFrequently:true});
 ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,cols,h);
 const map=ctx.getImageData(0,0,cols,h).data;
 const dyes=[0x201820,0xbe1224,0xf6e3bd,0x6a8248,0x245d68,0xbb7740,0x7d1b25,0xf6f1db,0xd3aa7b];
 const hue=(r,g,b)=>{
  const max=Math.max(r,g,b),min=Math.min(r,g,b),l=.33*r+.49*g+.18*b;
  if(r>64&&r>g*1.72&&r>b*1.49&&g<85)return r<111?6:1;
  if(l<62)return 0;
  if(b>r*1.05&&g>r*1.13&&b>g*.75)return 4;
  if(g>b*1.22&&g>=r*.95&&l<183)return 3;
  if(l<90)return 0;
  if(r>g*1.26&&r>b*1.52&&l<168)return 5;
  if(l<147&&g>=b*1.13&&g>=r*.87)return 3;
  if(l>=201&&b>=.80*r)return 7;
  if(l<177)return 8;
  return 2
 };
 const cache=new Map();
 function line(n){
  const y=h-1-Math.floor((n+.5)*h/rows);
  if(cache.has(y))return cache.get(y);
  const a=new Uint8Array(cols),b=new Uint8Array(cols);
  for(let i=0,k=y*cols*4;i<cols;i++,k+=4){
   let id=hue(map[k],map[k+1],map[k+2]);
   // Treat shading within one dye as part of the same length.
   if(id===6)id=1;
   if(id===8||id===7)id=2;
   a[i]=id
  }
  for(let i=0;i<cols;i++){
   let v=a[i],m=0;
   for(let j=Math.max(0,i-2);j<=Math.min(cols-1,i+2);j++){
    let count=0;for(let t=Math.max(0,i-2);t<=Math.min(cols-1,i+2);t++)if(a[t]===a[j])count++;
    if(count>m||count===m&&a[j]===a[i]){v=a[j];m=count}
   }
   b[i]=v
  }
  const spans=[];
  for(let i=0;i<cols;){
   let end=i+1;while(end<cols&&b[end]===b[i])end++;
   if(end-i<=2&&i){b.fill(b[i-1],i,end);i=end;continue}
   i=end
  }
  for(let i=0;i<cols;){
   let end=i+1;while(end<cols&&b[end]===b[i])end++;
   let id=b[i],r=0,g=0,bl=0,count=0;
   for(let v=i;v<end;v++){
    if(a[v]!==id)continue;
    let k=4*(y*cols+v);
    r+=map[k];g+=map[k+1];bl+=map[k+2];count++;
   }
   let shade=dyes[id];
   if(count){
    const c=(v,k)=>Math.round(v/count*.66+.34*((dyes[id]>>k)&255));
    shade=(c(r,16)<<16)|(c(g,8)<<8)|c(bl,0)
   }
   spans.push({i,end,id,shade,left:(i-cols/2)/600,right:(end-cols/2)/600});i=end
  }
  cache.set(y,spans);return spans
 }
 function resolve(row,slot){
  row=Math.min(row,rows-1);const spans=line(row),dir=row%2===0?1:-1;
  const j=dir>0?slot:spans.length-1-slot;
  const run=spans[j];return {row,slot,dir,run,spans,j}
 }
 return {cols,rows,width,length,pitch,line,resolve}
};
