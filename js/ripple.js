/* Background ripple: faint rings follow the cursor over empty background. */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var c=document.createElement('canvas');c.className='ripple-layer';c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1';
  document.body.insertBefore(c,document.body.firstChild);
  var x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W,H,rings=[],raf=0,lx=-999,ly=-999;
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var SKIP='a,button,input,textarea,select,video,img,.card,.rcard,.cs-card,.ind-card,.chip,.pill,nav,header.site-nav';
  addEventListener('pointermove',function(e){
    var dx=e.clientX-lx,dy=e.clientY-ly;if(dx*dx+dy*dy<1600)return;
    var t=e.target;if(t&&t.closest&&t.closest(SKIP))return;
    lx=e.clientX;ly=e.clientY;
    rings.push({x:lx,y:ly,t:performance.now()});if(rings.length>14)rings.shift();
    if(!raf)raf=requestAnimationFrame(draw);
  },{passive:true});
  var D=1100;
  function draw(now){
    x.clearRect(0,0,W,H);
    rings=rings.filter(function(r){return now-r.t<D});
    for(var i=0;i<rings.length;i++){
      var r=rings[i],p=(now-r.t)/D,e=1-Math.pow(1-p,3);
      x.beginPath();x.arc(r.x,r.y,6+e*54,0,6.2832);
      x.strokeStyle='rgba(52,80,110,'+(0.22*(1-p)).toFixed(3)+')';x.lineWidth=1.2;x.stroke();
      if(p<.6){x.beginPath();x.arc(r.x,r.y,4+e*30,0,6.2832);x.strokeStyle='rgba(150,130,210,'+(0.16*(1-p/.6)).toFixed(3)+')';x.stroke();}
    }
    raf=rings.length?requestAnimationFrame(draw):0;
  }
})();
