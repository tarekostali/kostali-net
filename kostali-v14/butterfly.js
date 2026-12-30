(()=>{
  const flight=document.querySelector('.orb-flight');
  const butterfly=flight?.querySelector('.butterfly');
  if(!butterfly)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const particles=[];
  let frame=0,last=null,lastEmission=-Infinity;
  function emit(now){
    const field=flight.getBoundingClientRect(), insect=butterfly.getBoundingClientRect();
    if(!field.width||!field.height)return;
    const x=insect.left+insect.width/2-field.left;
    const y=insect.top+insect.height/2-field.top;
    const dx=last?last.x-x:0,dy=last?last.y-y:0;
    last={x,y};
    const node=document.createElement('span');
    node.className='orb-star';
    node.style.left=x+'px';
    node.style.top=y+'px';
    node.style.setProperty('--star-size',(3+Math.random()*1.5).toFixed(2)+'px');
    flight.append(node);
    particles.push({node,born:now,dx:Math.max(-7,Math.min(7,dx*3))+(Math.random()-.5)*8,dy:Math.max(-7,Math.min(7,dy*3))+(Math.random()-.5)*5+8});
    if(particles.length>6)particles.shift().node.remove();
  }
  function tick(now){
    if(reduced.matches||document.hidden){frame=0;return;}
    if(now-lastEmission>=210){emit(now);lastEmission=now;}
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i],age=(now-p.born)/1150;
      if(age>=1){p.node.remove();particles.splice(i,1);continue;}
      const drift=1-Math.pow(1-age,2);
      const opacity=age<.13?.95*age/.13:.95*Math.pow(1-(age-.13)/.87,.8);
      p.node.style.opacity=opacity.toFixed(3);
      p.node.style.transform='translate(calc(-50% + '+(p.dx*drift).toFixed(2)+'px),calc(-50% + '+(p.dy*drift).toFixed(2)+'px)) rotate('+(age*45).toFixed(1)+'deg) scale('+(1-.7*age).toFixed(3)+')';
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;last=null;lastEmission=-Infinity;
    particles.splice(0).forEach(p=>p.node.remove());
    if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  reduced.addEventListener?.('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
})();
