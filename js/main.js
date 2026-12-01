(function(){
  var cases={
    a:{name:"200 LFM",r:"0.400 °C/W",p:"2.19 Pa",v:"about 950 (laminar)",m:"45.86"},
    b:{name:"500 LFM",r:"0.273 °C/W",p:"7.03 Pa",v:"about 2,360 (laminar)",m:"39.18"},
    c:{name:"800 LFM",r:"0.185 °C/W",p:"19.16 Pa",v:"about 3,770 (SST k-ω)",m:"34.67"}
  };
  var fields={
    "3d":"3D heat sink surface temperature",
    temp:"Air temperature on the mid-plane",
    pressure:"Static pressure on the mid-plane",
    velocity:"Velocity magnitude on the mid-plane"
  };
  var cur={c:"b",f:"3d"};
  var img=document.getElementById("viewer-img");
  if(!img)return;
  function show(){
    img.src="images/"+cur.c+"-"+cur.f+".png";
    img.alt=fields[cur.f]+", "+cases[cur.c].name;
    document.getElementById("viewer-cap").textContent=cases[cur.c].name+": "+fields[cur.f]+" (hottest point on base "+cases[cur.c].m+" °C)"+(cur.f==="pressure"?". Colours show static pressure; the readout is the total-pressure drop.":"");
    document.getElementById("ro-t").textContent=cases[cur.c].r;
    document.getElementById("ro-p").textContent=cases[cur.c].p;
    document.getElementById("ro-v").textContent=cases[cur.c].v;
    document.querySelectorAll("[data-case]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.case===cur.c)});
    document.querySelectorAll("[data-field]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.field===cur.f)});
  }
  document.querySelectorAll("[data-case]").forEach(function(b){b.addEventListener("click",function(){cur.c=b.dataset.case;show()})});
  document.querySelectorAll("[data-field]").forEach(function(b){b.addEventListener("click",function(){cur.f=b.dataset.field;show()})});
  show();
})();
