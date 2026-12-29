/* Venue address, and a light breeze through the bride's veil on the last screen. */
(()=>{
for(const line of window.VENUE||[]){const s=document.createElement('span');s.textContent=line;$('#addr').append(s)}
const host=$('#thanks'),pic=$('#thanks .page-img');
let on=false,last=0;new IntersectionObserver(([e])=>on=e.isIntersecting,{threshold:.3}).observe(host);
const c=document.createElement('canvas');c.className='breeze';let gl,T;
function setup(){try{gl=c.getContext('webgl');if(!gl)return;
const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s},p=gl.createProgram();
gl.attachShader(p,sh(35633,'attribute vec2 a;varying vec2 p;void main(){p=vec2(60.,440.)+vec2(a.x,1.-a.y)*vec2(780.,552.);gl_Position=vec4(a*2.-1.,0,1);}'));
gl.attachShader(p,sh(35632,`precision mediump float;varying vec2 p;uniform sampler2D s,m;uniform float t;
void main(){vec2 k=texture2D(m,p/vec2(900.,1600.)).rg;
vec2 o=k.r*vec2(9.*(sin(p.y*.035-t*2.6)+.4*sin(p.y*.09-t*4.1)),4.*sin(p.x*.03-t*2.1))+k.g*vec2(3.5*sin(p.y*.09-t*3.4),1.5*sin(p.x*.11-t*4.));
gl_FragColor=texture2D(s,(p+o)/vec2(900.,1600.));}`));
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
// power-of-two copies keep every phone's graphics chip happy
const texture=(unit,img,cw,ch)=>{const copy=document.createElement('canvas');copy.width=cw;copy.height=ch;copy.getContext('2d').drawImage(img,0,0,cw,ch);
gl.activeTexture(33984+unit);gl.bindTexture(3553,gl.createTexture());for(const k of[10242,10243])gl.texParameteri(3553,k,33071);gl.texParameteri(3553,10241,9729);gl.texImage2D(3553,0,6408,6408,5121,copy)};
texture(0,pic,1024,2048);texture(1,mask,512,1024);gl.uniform1i(gl.getUniformLocation(p,'m'),1);
T=gl.getUniformLocation(p,'t');pic.after(c)}catch(e){gl=null}}
const mask=new Image();mask.src='wind-mask.png';
Promise.all([pic,mask].map(i=>i.complete&&i.naturalWidth?1:new Promise(ok=>i.addEventListener('load',ok,{once:true})))).then(setup);
(function tick(now){requestAnimationFrame(tick);if(!on||still||now-last<33)return;last=now;
if(gl&&c.isConnected){const r=Math.min(devicePixelRatio,2),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);
if(w&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;gl.viewport(0,0,w,h)}gl.uniform1f(T,now/1000);gl.drawArrays(5,0,4)}
})(0);
})();
