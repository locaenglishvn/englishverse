const { chromium } = require('playwright'); const fs=require('fs');
const D='/tmp/claude-0/s/109291676929/scratchpad/vid/src/';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript(() => { localStorage.setItem('ev_name', 'QA'); localStorage.setItem('ev_qa', '1'); });
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(10000);
  await p.evaluate(() => { SKY_ALL = true; if (typeof forceLod==='function') forceLod(); player.visible=false; document.querySelectorAll('body > *:not(canvas)').forEach(e=>e.style.visibility='hidden'); });
  await p.waitForTimeout(6000);
  const shots = { aerial:[0,90,150, 0,0,-10], low:[-30,14,70, 10,6,-20], plaza:[8,4,48, 0,5,10] };
  for (const [n,[x,y,z,tx,ty,tz]] of Object.entries(shots)) {
    const u = await p.evaluate(([x,y,z,tx,ty,tz]) => { const c=new THREE.PerspectiveCamera(50,16/9,0.5,2000); c.position.set(x,y,z); c.lookAt(tx,ty,tz); scene.fog=null; renderer.render(scene,c); return renderer.domElement.toDataURL('image/png'); }, [x,y,z,tx,ty,tz]);
    fs.writeFileSync(D+n+'.png', Buffer.from(u.split(',')[1],'base64'));
  }
  await b.close();
})();
