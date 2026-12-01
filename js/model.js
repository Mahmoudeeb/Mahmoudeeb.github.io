(function(){
  var host=document.getElementById("model3d");
  if(!host||!window.THREE||!THREE.OrbitControls)return;
  var T=THREE,renderer;
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});}
  catch(e){host.innerHTML='<p class="note">Your browser could not start WebGL, so the 3D model is unavailable.</p>';return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-label","Interactive 3D model of the heat sink. Drag to rotate, scroll to zoom, right-drag to pan.");
  var scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,1,3000);
  var W=71.1,tb=13.2,L=152.4,H=50.8;
  var metal=new T.MeshStandardMaterial({color:0xc3cbd1,metalness:0.55,roughness:0.42});
  var lineMat=new T.LineBasicMaterial({color:0x12212c,transparent:true,opacity:0.45});
  var sink=new T.Group(),outlines=new T.Group();scene.add(sink);sink.add(outlines);
  if(!window.HEATSINK_STL||!T.STLLoader){host.innerHTML='<p class="note">The 3D model data could not be loaded.</p>';return;}
  var bin=atob(window.HEATSINK_STL),buf=new Uint8Array(bin.length);
  for(var k=0;k<bin.length;k++)buf[k]=bin.charCodeAt(k);
  var geo=new T.STLLoader().parse(buf.buffer);
  geo.rotateX(-Math.PI/2);geo.translate(-W/2,0,L/2);
  sink.add(new T.Mesh(geo,metal));
  outlines.add(new T.LineSegments(new T.EdgesGeometry(geo,20),lineMat));
  var heat=new T.Mesh(new T.BoxGeometry(W,0.8,L),new T.MeshBasicMaterial({color:0xc9411c}));
  heat.position.y=-tb-0.4;sink.add(heat);
  var flow=new T.Group();scene.add(flow);
  [-24,-8,8,24].forEach(function(x){
    [14,38].forEach(function(y){
      var a=new T.ArrowHelper(new T.Vector3(0,0,1),new T.Vector3(x,y,-L/2-70),55,0x1c6e8c,14,7);
      flow.add(a);
    });
  });
  scene.add(new T.HemisphereLight(0xffffff,0x8899aa,0.9));
  var d1=new T.DirectionalLight(0xffffff,0.9);d1.position.set(1,2,1.5);scene.add(d1);
  var d2=new T.DirectionalLight(0xffffff,0.45);d2.position.set(-1.5,1,-1);scene.add(d2);
  var home=new T.Vector3(150,105,185),target=new T.Vector3(0,14,-10);
  camera.position.copy(home);
  var controls=new T.OrbitControls(camera,renderer.domElement);
  controls.target.copy(target);controls.enableDamping=true;controls.dampingFactor=0.08;
  controls.minDistance=80;controls.maxDistance=700;controls.autoRotateSpeed=1.2;controls.update();
  function size(){
    var w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  if(window.ResizeObserver)new ResizeObserver(size).observe(host);else window.addEventListener("resize",size);
  size();
  var tg={
    rotate:function(on){controls.autoRotate=on;},
    flow:function(on){flow.visible=on;},
    heat:function(on){heat.visible=on;},
    lines:function(on){outlines.visible=on;}
  };
  document.querySelectorAll("[data-toggle]").forEach(function(b){
    b.addEventListener("click",function(){
      var on=b.getAttribute("aria-pressed")!=="true";
      b.setAttribute("aria-pressed",on);tg[b.dataset.toggle](on);
    });
  });
  var reset=document.getElementById("model-reset");
  if(reset)reset.addEventListener("click",function(){camera.position.copy(home);controls.target.copy(target);controls.update();});
  (function loop(){requestAnimationFrame(loop);if(document.hidden)return;controls.update();renderer.render(scene,camera);})();
})();
