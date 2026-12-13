// Draw a wave of points without external images or libraries.
const ctx = document.querySelector('canvas').getContext('2d');
for(let row=0;row<42;row++){
  for(let col=0;col<78;col++){
    const x=15+col*10;
    const y=220+row*6+130*Math.sin(col/11+row/14)+45*Math.cos(col/7-row/12);
    ctx.fillStyle='hsl('+(219-row*1.25)+' 92% 68%)';
    ctx.beginPath();
    ctx.arc(x,y,1.2+row/23,0,Math.PI*2);
    ctx.fill();
  }
}
