import * as THREE from "three";
import { Sky } from "three/addons/objects/Sky.js";
import { createDistrictMaterials } from "./materials.js";
import chapterData from "./chapter-data.json";
import "./style.css";
import { createCrowd } from "./crowd-system.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { SSAOPass } from "three/addons/postprocessing/SSAOPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const root = document.querySelector("#game");
const loading = document.querySelector("#loading");
const errorBox = document.querySelector("#error");
const prompt = document.querySelector("#prompt");
const toast = document.querySelector("#toast");

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x89949a);
  scene.fog = new THREE.FogExp2(0x89949a, 0.012);
  const camera = new THREE.PerspectiveCamera( sixty(), innerWidth / innerHeight, 0.1, 260 );
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.15));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.useLegacyLights = false;
  let graphicsQuality = "medium";
  const qualitySettings = { low:{pixelRatio:.85,shadows:false,shadowSize:512,fog:.016,exposure:1.02,sun:2.4,ao:false,bloom:0.08}, medium:{pixelRatio:1.1,shadows:true,shadowSize:1024,fog:.012,exposure:1.06,sun:2.8,ao:false,bloom:0.12}, high:{pixelRatio:1.45,shadows:true,shadowSize:2048,fog:.009,exposure:1.12,sun:3.1,ao:true,bloom:0.2}, ultra:{pixelRatio:1.8,shadows:true,shadowSize:4096,fog:.007,exposure:1.16,sun:3.3,ao:true,bloom:0.28} };
  function applyGraphicsQuality(level) {
    graphicsQuality = qualitySettings[level] ? level : "medium";
    const settings = qualitySettings[graphicsQuality];
    renderer.setPixelRatio(Math.min(devicePixelRatio, settings.pixelRatio));
    renderer.setSize(innerWidth,innerHeight);
    renderer.shadowMap.enabled=settings.shadows;
    sun.shadow.mapSize.set(settings.shadowSize,settings.shadowSize);
    scene.fog.density=settings.fog;
    renderer.toneMappingExposure=settings.exposure;
    sun.intensity=settings.sun;
    ssaoPass.enabled=settings.ao;
    bloomPass.strength=settings.bloom;
    composer.setPixelRatio(Math.min(devicePixelRatio,settings.pixelRatio));
    composer.setSize(innerWidth,innerHeight);
    sun.shadow.bias=-0.00012;
    sun.shadow.normalBias=0.025;
    sun.shadow.camera.updateProjectionMatrix();
    document.querySelectorAll("[data-quality]").forEach(button=>button.classList.toggle("selected",button.dataset.quality===graphicsQuality));
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene,camera));
  const ssaoPass = new SSAOPass(scene,camera,innerWidth,innerHeight);
  ssaoPass.kernelRadius = 12;
  ssaoPass.minDistance = 0.002;
  ssaoPass.maxDistance = 0.12;
  composer.addPass(ssaoPass);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.18,0.42,0.84);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  root.prepend(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc9d8e2, 0x44372c, 1.8));
  const sun = new THREE.DirectionalLight(0xffd5a0, 3.2);
  sun.position.set(-28, 48, 20); sun.castShadow = true;
  sun.shadow.bias = -0.00012; sun.shadow.normalBias = 0.025;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 150;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -48; sun.shadow.camera.right = 48;
  sun.shadow.camera.top = 48; sun.shadow.camera.bottom = -48;
  scene.add(sun);
  const sky = new Sky();
  sky.scale.setScalar(450000);
  sky.material.uniforms.turbidity.value = 7.5;
  sky.material.uniforms.rayleigh.value = 2.2;
  sky.material.uniforms.mieCoefficient.value = 0.0045;
  sky.material.uniforms.mieDirectionalG.value = 0.82;
  sky.material.uniforms.sunPosition.value.copy(sun.position).normalize();
  sky.frustumCulled = false;
  scene.add(sky);
  document.querySelectorAll("[data-quality]").forEach(button=>button.addEventListener("click",()=>applyGraphicsQuality(button.dataset.quality)));
  applyGraphicsQuality("high");

  const mats = createDistrictMaterials();
  const buildingMeshes = [];
  const buildingColliders = [];
  const propColliders = [];
  const box = (w,h,d,mat,x,y,z,cast=true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    m.position.set(x,y,z); m.castShadow=cast; m.receiveShadow=true; scene.add(m); return m;
  };

  // Compact fictional Iranian-inspired bazaar street: authored geometry, not map-derived.
  box(180,.5,180,mats.asphalt,0,-.35,0,false);
  // Worn curb stones and restrained lane markings add scale cues to the street.
  for (let side of [-1, 1]) {
    for (let z = -42; z <= 42; z += 3) {
      box(0.42, 0.16, 2.7, mats.stone, side * 14.8, -0.02, z, false);
    }
  }
  for (let z = -35; z <= 30; z += 13) {
    box(0.12, 0.025, 4.2, new THREE.MeshStandardMaterial({ color: 0xb9ad91, roughness: 0.9 }), 0, -0.075, z, false);
  }
  box(5,.12,100,mats.stone,-12,-.04,0,false); box(5,.12,100,mats.stone,12,-.04,0,false);
  for(let side of [-1,1]){
    for(let i=0;i<7;i++){
      const z=-38+i*12, h=9+(i%3)*2, w=10+(i%2)*2, x=side*20;
      const building = box(w,h,11,i%3===0?mats.teal:mats.plaster,x,h/2,z);
      buildingMeshes.push(building);
      buildingColliders.push(new THREE.Box3().setFromObject(building));
      box(w+.3,.45,11.3,mats.dark,x,h+.2,z);
      for(let f=0;f<2;f++) for(let c=0;c<2;c++){
        const wx=x-side*2.7+c*5.2, wy=2.7+f*3.1;
        box(1.7,1.8,.12,mats.glass,wx,wy,z+side*5.57,false);
        box(2,.12,.2,mats.brass,wx,wy-.98,z+side*5.7,false);
      }
      // Shop awning and sign fascia.
      box(5,.16,2.1,mats.brass,x,2.3,z+side*6.2,false);
      box(4.4,.65,.16,mats.dark,x,3.3,z+side*5.7,false);
      // Small projecting balconies, railings and rooftop utility units.
      if (i % 2 === 0) {
        box(4.2,.16,1.15,mats.stone,x,5.25,z+side*6.25,false);
        box(4.2,.12,.12,mats.dark,x,6.05,z+side*6.8,false);
        for (let post=-2; post<=2; post++) box(.09,.8,.09,mats.dark,x+post*.95,5.65,z+side*6.8,false);
      }
      box(1.25,.8,.75,mats.dark,x+side*2.7,h+.65,z+side*3.1,false);
      box(1.4,.1,.9,mats.stone,x+side*2.7,h+1.08,z+side*3.1,false);
    }
  }
  // Hanging lamps, cables and a distant landmark arch.
  for(let z=-30;z<40;z+=15){
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,24,6),mats.dark);
    cable.rotation.z=Math.PI/2; cable.position.set(0,8,z); scene.add(cable);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),new THREE.MeshStandardMaterial({color:0xffc879,emissive:0x9a4f13,emissiveIntensity:1.4}));
    lamp.position.set(0,7.8,z); scene.add(lamp);
  }
  box(1,8,1,mats.stone,-5,4,-49); box(1,8,1,mats.stone,5,4,-49); box(11,1.2,1.2,mats.brass,0,8,-49);
  // Street furniture: utility poles, bins and low shop-side details.
  for (let z = -30; z <= 24; z += 18) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.11,.16,7,8),mats.dark);
    pole.position.set(-10,3.5,z); pole.castShadow=true; scene.add(pole);
    box(1.1,1.25,.9,mats.teal,10,.65,z+4,false);
  }

  // Static street obstacles: simple authored props for navigation and collision.
  const crateMat=new THREE.MeshStandardMaterial({color:0x72583b,roughness:.94});
  const barrelMat=new THREE.MeshStandardMaterial({color:0x48545a,metalness:.45,roughness:.62});
  for(const [x,z] of [[-8,5],[8,-7],[-8,-19],[8,17]]) {
    const crate=box(1.05,1.05,1.05,crateMat,x,.525,z);
    propColliders.push(new THREE.Box3().setFromObject(crate));
  }
  for(const [x,z] of [[-7,-11],[7,10]]) {
    const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.15,12),barrelMat);
    barrel.position.set(x,.575,z);barrel.castShadow=true;barrel.receiveShadow=true;scene.add(barrel);
    propColliders.push(new THREE.Box3().setFromObject(barrel));
  }
  // Cache static world bounds once; do not allocate a merged collider array every frame.
  const allCollisionBounds=[...buildingColliders,...propColliders];

  // Kian Farzan blockout: a lightweight procedural humanoid rig, not final character art.
  const player = new THREE.Group(); scene.add(player);
  const rig = new THREE.Group(); player.add(rig);
  const cloth = new THREE.MeshStandardMaterial({color:0x202832,roughness:.86});
  const clothLight = new THREE.MeshStandardMaterial({color:0x343e49,roughness:.9});
  const skin = new THREE.MeshStandardMaterial({color:0x9b7255,roughness:.92});
  const bootMat = new THREE.MeshStandardMaterial({color:0x17191c,roughness:.95});
  const limb = (radius,length,material,parent,x,y,z) => {
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius,length,4,8),material);
    mesh.position.set(x,y,z); mesh.castShadow=true; parent.add(mesh); return mesh;
  };
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.39,.72,5,10),cloth);
  torso.position.y=1.18; torso.castShadow=true; rig.add(torso);
  const vest = new THREE.Mesh(new THREE.BoxGeometry(.72,.58,.43),clothLight);
  vest.position.set(0,1.25,-.015); vest.castShadow=true; rig.add(vest);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.18,10),skin);
  neck.position.y=1.72; rig.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.255,16,12),skin);
  head.position.y=1.98; head.scale.set(.92,1.08,.94); head.castShadow=true; rig.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.258,14,8,0,Math.PI*2,0,Math.PI*.48),bootMat);
  hair.position.set(0,2.08,.015); rig.add(hair);
  const leftArm = new THREE.Group(), rightArm = new THREE.Group();
  leftArm.position.set(-.48,1.48,0); rightArm.position.set(.48,1.48,0);
  rig.add(leftArm,rightArm);
  for (const [arm,sign] of [[leftArm,-1],[rightArm,1]]) {
    limb(.13,.48,cloth,arm,0,-.28,0);
    limb(.105,.38,skin,arm,0,-.72,0);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),skin);
    hand.position.y=-.94; arm.add(hand);
  }
  const leftLeg = new THREE.Group(), rightLeg = new THREE.Group();
  leftLeg.position.set(-.2,.78,0); rightLeg.position.set(.2,.78,0);
  rig.add(leftLeg,rightLeg);
  for (const leg of [leftLeg,rightLeg]) {
    limb(.17,.48,cloth,leg,0,-.28,0);
    limb(.135,.43,clothLight,leg,0,-.7,0);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(.27,.16,.42),bootMat);
    boot.position.set(0,-.98,-.09); boot.castShadow=true; leg.add(boot);
  }

  // Character equipment and interaction prototype: two swappable procedural weapons.
  const weaponRoot = new THREE.Group(); weaponRoot.position.set(.36,1.08,-.42); rig.add(weaponRoot);
  const weaponDark = new THREE.MeshStandardMaterial({color:0x20262b,metalness:.62,roughness:.48});
  const weaponSteel = new THREE.MeshStandardMaterial({color:0x59636a,metalness:.78,roughness:.32});
  const rifle = new THREE.Group(); weaponRoot.add(rifle);
  const rifleBody = new THREE.Mesh(new THREE.BoxGeometry(.13,.15,.78),weaponDark); rifleBody.position.z=-.12; rifle.add(rifleBody);
  const rifleBarrel = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.42,8),weaponSteel); rifleBarrel.rotation.x=Math.PI/2; rifleBarrel.position.z=-.68; rifle.add(rifleBarrel);
  const rifleStock = new THREE.Mesh(new THREE.BoxGeometry(.12,.13,.28),weaponDark); rifleStock.position.z=.38; rifle.add(rifleStock);
  const pistol = new THREE.Group(); weaponRoot.add(pistol);
  const pistolBody = new THREE.Mesh(new THREE.BoxGeometry(.13,.13,.34),weaponSteel); pistolBody.position.z=-.08; pistol.add(pistolBody);
  const pistolGrip = new THREE.Mesh(new THREE.BoxGeometry(.11,.2,.13),weaponDark); pistolGrip.position.set(0,-.15,.04); pistol.add(pistolGrip);
  let equippedWeapon = "rifle", punching = 0, sitting = false;
  pistol.visible=false;
  function equipWeapon(type) { equippedWeapon=type==="pistol"?"pistol":"rifle"; rifle.visible=equippedWeapon==="rifle"; pistol.visible=equippedWeapon==="pistol"; toast.textContent="EQUIPPED · "+equippedWeapon.toUpperCase(); }
  function showPhone() { const phone=document.querySelector("#phone-panel"); phone.classList.toggle("hidden"); }
  function changeOutfit() { const dark=cloth.color.getHex()===0x202832; cloth.color.setHex(dark?0x344c3b:0x202832); clothLight.color.setHex(dark?0x52654b:0x343e49); toast.textContent=dark?"OUTFIT · FIELD OLIVE":"OUTFIT · URBAN DARK"; }

  player.position.set(0,0,18);

  // Mission, NPC, world interaction, local save/load and procedural ambience.
  const missionTitle=document.querySelector("#mission-title"), missionObjective=document.querySelector("#mission-objective"), missionProgress=document.querySelector("#mission-progress");
  const saveStatus=document.querySelector("#save-status"), npcPanel=document.querySelector("#npc-panel"), npcLine=document.querySelector("#npc-line");
  const missionSteps=chapterData.missionSteps;
  let missionStep=0, componentCollected=false, npcTalked=false, npcMood="calm", lastDialogue=0;
  function refreshMission(){const step=missionSteps[missionStep];missionTitle.textContent=step.title;missionObjective.textContent=step.text;missionProgress.style.background=`linear-gradient(90deg,#c9a36e ${missionStep/4*100}%,#ffffff22 ${missionStep/4*100}%)`;}
  refreshMission();
  const npc=new THREE.Group();scene.add(npc);npc.position.set(5,0,-15);
  const npcCoat=new THREE.MeshStandardMaterial({color:0x536052,roughness:.92}), npcSkin=new THREE.MeshStandardMaterial({color:0x987052,roughness:.9});
  const npcBody=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.72,4,8),npcCoat);npcBody.position.y=1.05;npc.add(npcBody);
  const npcHead=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),npcSkin);npcHead.position.y=1.72;npc.add(npcHead);
  const npcHair=new THREE.Mesh(new THREE.SphereGeometry(.225,12,8,0,Math.PI*2,0,Math.PI*.48),bootMat);npcHair.position.y=1.82;npc.add(npcHair);
  npc.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  const npcRoute=[new THREE.Vector3(5,0,-15),new THREE.Vector3(7,0,-11),new THREE.Vector3(4,0,-8),new THREE.Vector3(5,0,-15)];
  let npcRouteIndex=1,npcWait=1.5;
  const crowd = createCrowd(THREE, scene);
  const crowdLabel = document.createElement("div");
  crowdLabel.textContent = "CIVILIANS · " + crowd.count;
  Object.assign(crowdLabel.style,{position:"absolute",left:"28px",top:"92px",zIndex:"2",padding:"7px 10px",background:"rgba(5,8,12,.72)",border:"1px solid rgba(208,170,112,.3)",color:"#d9bd8e",fontSize:"9px",letterSpacing:"1.5px",pointerEvents:"none"});
  root.appendChild(crowdLabel);
  const pickup=new THREE.Group();scene.add(pickup);pickup.position.set(-5,0,-3);
  const pickupMesh=new THREE.Mesh(new THREE.BoxGeometry(.48,.28,.32),new THREE.MeshStandardMaterial({color:0xb78a4d,metalness:.45,roughness:.5,emissive:0x3c2108}));pickupMesh.position.y=.35;pickup.add(pickupMesh);
  const pickupRing=new THREE.Mesh(new THREE.TorusGeometry(.55,.025,6,24),mats.brass);pickupRing.rotation.x=Math.PI/2;pickupRing.position.y=.06;pickup.add(pickupRing);
  function nearObject(pos,r=2.7){return player.position.distanceTo(pos)<r;}
  function interactWorld(){
    if(missionStep===0&&nearObject(objective.position,3.2)){missionStep=1;toast.textContent="TRANSMITTER LOCATED";refreshMission();return;}
    if(missionStep===1&&nearObject(npc.position,3.1)){npcTalked=true;missionStep=2;npcLine.textContent="The radio part was left beside the supply crates. Take it back to the transmitter.";npcPanel.classList.remove("hidden");setTimeout(()=>npcPanel.classList.add("hidden"),4800);refreshMission();toast.textContent="CONTACT UPDATED YOUR OBJECTIVE";return;}
    if(missionStep===2&&!componentCollected&&nearObject(pickup.position,2.6)){componentCollected=true;pickup.visible=false;missionStep=3;toast.textContent="RADIO COMPONENT RECOVERED";refreshMission();return;}
    if(missionStep===3&&nearObject(objective.position,3.2)){missionStep=4;complete=true;toast.textContent="CHAPTER 01 COMPLETE · SIGNAL RESTORED";refreshMission();saveGame();return;}
    if(nearObject(npc.position,3.1)){npcLine.textContent=npcMood==="alert"?"Keep your distance. The streets aren't safe.":"Stay sharp. Something is wrong with the signal.";npcPanel.classList.remove("hidden");lastDialogue=performance.now();return;}
    toast.textContent="NOTHING TO INTERACT WITH";
  }
  function saveGame(){try{const data={version:1,player:{x:player.position.x,y:player.position.y,z:player.position.z,yaw,rotation:player.rotation.y},missionStep,componentCollected,npcTalked,weapon:equippedWeapon,outfit:cloth.color.getHex(),quality:graphicsQuality,stamina};localStorage.setItem("khaos-save-v1",JSON.stringify(data));saveStatus.textContent="GAME SAVED · LOCAL SLOT 01";return true;}catch(err){saveStatus.textContent="SAVE FAILED";return false;}}
  function loadGame(){try{const raw=localStorage.getItem("khaos-save-v1");if(!raw){saveStatus.textContent="NO SAVE FOUND";return;}const d=JSON.parse(raw);if(d.version!==1)throw new Error("Unsupported save version");player.position.set(d.player.x,d.player.y,d.player.z);yaw=d.player.yaw;player.rotation.y=d.player.rotation??0;missionStep=Math.max(0,Math.min(4,d.missionStep|0));componentCollected=!!d.componentCollected;npcTalked=!!d.npcTalked;complete=missionStep===4;pickup.visible=!componentCollected;if(d.weapon==="pistol"||d.weapon==="rifle")equipWeapon(d.weapon);if(Number.isInteger(d.outfit)){cloth.color.setHex(d.outfit);clothLight.color.setHex(d.outfit===0x344c3b?0x52654b:0x343e49);}if(qualitySettings[d.quality])applyGraphicsQuality(d.quality);stamina=THREE.MathUtils.clamp(d.stamina??100,0,100);refreshMission();saveStatus.textContent="SAVE LOADED · LOCAL SLOT 01";}catch(err){saveStatus.textContent="LOAD FAILED · SAVE INVALID";console.error(err);}}
  let audioContext=null,ambientGain=null;
  function startAmbience(){if(audioContext){if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});return;}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioContext=new AC();ambientGain=audioContext.createGain();ambientGain.gain.value=.0001;ambientGain.connect(audioContext.destination);const osc=audioContext.createOscillator(),filter=audioContext.createBiquadFilter();osc.type="triangle";osc.frequency.value=68;filter.type="lowpass";filter.frequency.value=145;const gain=audioContext.createGain();gain.gain.value=.18;osc.connect(filter);filter.connect(gain);gain.connect(ambientGain);osc.start();const lfo=audioContext.createOscillator(),lfoGain=audioContext.createGain();lfo.frequency.value=.13;lfoGain.gain.value=16;lfo.connect(lfoGain);lfoGain.connect(osc.frequency);lfo.start();ambientGain.gain.setTargetAtTime(.055,audioContext.currentTime,.8);}
  function updateNPC(dt){const target=npcRoute[npcRouteIndex],delta=target.clone().sub(npc.position);if(delta.length()<.35){npcWait-=dt;if(npcWait<=0){npcRouteIndex=(npcRouteIndex+1)%npcRoute.length;npcWait=1.2+Math.random()*1.8;}}else{delta.normalize();npc.position.addScaledVector(delta,dt*.72);npc.rotation.y=Math.atan2(delta.x,delta.z);}const distance=player.position.distanceTo(npc.position);npcMood=distance<5?"alert":"calm";npcBody.material.color.setHex(npcMood==="alert"?0x685247:0x536052);}
  addEventListener("beforeunload",saveGame);

  let gaitTime=0;

  const objective = new THREE.Group(); scene.add(objective); objective.position.set(0,0,-35);
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.4,12),new THREE.MeshStandardMaterial({color:0xd9ad69,emissive:0x9b5b1e,emissiveIntensity:1.3}));
  beacon.position.y=1.2; objective.add(beacon);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1,.035,8,32),mats.brass); ring.rotation.x=Math.PI/2; ring.position.y=.12; objective.add(ring);

  const keys = new Set(); let yaw=0, pitch=-.12, locked=false, complete=false;
  const forward = new THREE.Vector3(), right = new THREE.Vector3();
  const cameraRay = new THREE.Raycaster();
  const cameraDirection = new THREE.Vector3();
  const desiredCamera = new THREE.Vector3();
  const cameraTarget = new THREE.Vector3();
  const playerRadius = .58;
  let verticalVelocity=0, grounded=true, crouching=false, stamina=100;
  const staminaFill=document.querySelector("#stamina-fill");
  const movementState=document.querySelector("#movement-state");
  const mapCanvas=document.querySelector("#minimap");
  const mapCtx=mapCanvas.getContext("2d");
  function resolveBuildingCollision(position) {
    for (const bounds of allCollisionBounds) {
      if (position.y + 2.15 < bounds.min.y || position.y > bounds.max.y) continue;
      const closestX = THREE.MathUtils.clamp(position.x,bounds.min.x,bounds.max.x);
      const closestZ = THREE.MathUtils.clamp(position.z,bounds.min.z,bounds.max.z);
      const dx = position.x - closestX, dz = position.z - closestZ;
      const distanceSq = dx*dx + dz*dz;
      if (distanceSq < playerRadius*playerRadius) {
        if (distanceSq < 1e-8) {
          const pushX = Math.min(Math.abs(position.x-bounds.min.x),Math.abs(bounds.max.x-position.x));
          const pushZ = Math.min(Math.abs(position.z-bounds.min.z),Math.abs(bounds.max.z-position.z));
          if (pushX < pushZ) position.x += position.x < (bounds.min.x+bounds.max.x)/2 ? -playerRadius : playerRadius;
          else position.z += position.z < (bounds.min.z+bounds.max.z)/2 ? -playerRadius : playerRadius;
        } else {
          const distance = Math.sqrt(distanceSq), push = playerRadius-distance;
          position.x += dx/distance*push;
          position.z += dz/distance*push;
        }
      }
    }
  }
  addEventListener("keydown",e=>{
    if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F5","F9"].includes(e.code))e.preventDefault();
    if(e.repeat&&["KeyE","F5","F9","Digit1","Digit2","KeyP","KeyC","KeyF","KeyX"].includes(e.code))return;
    keys.add(e.code);
    if(e.code==="Space"&&grounded&&!crouching){verticalVelocity=7.2;grounded=false;}
    if(e.code==="ControlLeft"||e.code==="ControlRight")crouching=true;
    if(e.code==="KeyE"){interactWorld();startAmbience();}
    if(e.code==="F5"){e.preventDefault();saveGame();}
    if(e.code==="F9"){e.preventDefault();loadGame();}
    if(e.code==="Escape")npcPanel.classList.add("hidden");
    if(e.code==="Digit1")equipWeapon("rifle");
    if(e.code==="Digit2")equipWeapon("pistol");
    if(e.code==="KeyP")showPhone();
    if(e.code==="KeyC")changeOutfit();
    if(e.code==="KeyF")punching=.42;
    if(e.code==="KeyX")sitting=!sitting;
  });
  addEventListener("keyup",e=>{keys.delete(e.code);if(e.code==="ControlLeft"||e.code==="ControlRight")crouching=false;});
  addEventListener("blur",()=>{keys.clear();crouching=false;});
  renderer.domElement.addEventListener("click",()=>renderer.domElement.requestPointerLock?.());
  document.addEventListener("pointerlockchange",()=>locked=document.pointerLockElement===renderer.domElement);
  document.addEventListener("mousemove",e=>{if(locked){yaw-=e.movementX*.0022;pitch=Math.max(-.55,Math.min(.25,pitch-e.movementY*.0017));}});
  function nearObjective(){return missionStep===0&&player.position.distanceTo(objective.position)<3.1 || missionStep===3&&player.position.distanceTo(objective.position)<3.1;}
  const clock=new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate); const dt=Math.min(clock.getDelta(),.04); updateNPC(dt); crowd.update(dt, player.position);
    forward.set(-Math.sin(yaw),0,-Math.cos(yaw)); right.set(Math.cos(yaw),0,-Math.sin(yaw));
    const move=new THREE.Vector3();
    if(keys.has("KeyW"))move.add(forward); if(keys.has("KeyS"))move.sub(forward);
    if(keys.has("KeyD"))move.add(right); if(keys.has("KeyA"))move.sub(right);
    const moving=move.lengthSq()>0;
    const sprinting=keys.has("ShiftLeft")&&moving&&stamina>0&&!crouching;
    if(sprinting)stamina=Math.max(0,stamina-dt*24);else stamina=Math.min(100,stamina+dt*(grounded?15:5));
    const moveSpeed=crouching?2.1:(sprinting?7:4.2);
    if(moving){
      move.normalize();
      const previousX=player.position.x, previousZ=player.position.z;
      player.position.addScaledVector(move,dt*moveSpeed);
      resolveBuildingCollision(player.position);
      player.position.x=THREE.MathUtils.clamp(player.position.x,-9,9);
      player.position.z=THREE.MathUtils.clamp(player.position.z,-43,27);
      player.rotation.y=Math.atan2(move.x,move.z);
      gaitTime+=dt*(sprinting?11:7.5);
      if (Math.abs(player.position.x-previousX)+Math.abs(player.position.z-previousZ)<.0005) gaitTime-=dt*(sprinting?11:7.5);
    }
    const gait=moving?Math.sin(gaitTime):0;
    const blend=1-Math.exp(-dt*12);
    leftLeg.rotation.x=THREE.MathUtils.damp(leftLeg.rotation.x,moving?gait*.62:0,12,dt);
    rightLeg.rotation.x=THREE.MathUtils.damp(rightLeg.rotation.x,moving?-gait*.62:0,12,dt);
    leftArm.rotation.x=THREE.MathUtils.damp(leftArm.rotation.x,moving?-gait*.48:0,12,dt);
    rightArm.rotation.x=THREE.MathUtils.damp(rightArm.rotation.x,moving?gait*.48:0,12,dt);
    punching=Math.max(0,punching-dt);
    const punchPose=punching>0?Math.sin((1-punching/.42)*Math.PI)*1.25:0;
    rightArm.rotation.x=THREE.MathUtils.damp(rightArm.rotation.x,(moving?gait*.48:0)-punchPose,14,dt);
    rig.position.y=THREE.MathUtils.damp(rig.position.y,(moving?Math.abs(gait)*.045:0)+(crouching?-.35:0)+(sitting?-.42:0),12,dt);
    rig.rotation.x=THREE.MathUtils.damp(rig.rotation.x,sitting?-.12:0,10,dt);
    leftLeg.rotation.x=THREE.MathUtils.damp(leftLeg.rotation.x,sitting?-.95:(moving?gait*.62:0),12,dt);
    rightLeg.rotation.x=THREE.MathUtils.damp(rightLeg.rotation.x,sitting?-.95:(moving?-gait*.62:0),12,dt);
    rig.rotation.z=THREE.MathUtils.damp(rig.rotation.z,moving?(sprinting?-.035:-.018):0,10,dt);
    verticalVelocity-=18*dt;player.position.y+=verticalVelocity*dt;
    if(player.position.y<=0){player.position.y=0;verticalVelocity=0;grounded=true;}
    movementState.textContent=crouching?"CROUCH":sprinting?"SPRINT":!grounded?"AIRBORNE":"READY";
    staminaFill.style.width=stamina.toFixed(0)+"%";
    cameraTarget.set(player.position.x,1.3,player.position.z);
    const offset=new THREE.Vector3(Math.sin(yaw)*6,3.1+pitch*3,Math.cos(yaw)*6);
    desiredCamera.copy(cameraTarget).add(offset);
    cameraDirection.copy(desiredCamera).sub(cameraTarget).normalize();
    cameraRay.set(cameraTarget,cameraDirection);
    cameraRay.far=offset.length();
    const cameraHits=cameraRay.intersectObjects(buildingMeshes,false);
    if(cameraHits.length) desiredCamera.copy(cameraTarget).addScaledVector(cameraDirection,Math.max(1.05,cameraHits[0].distance-.32));
    camera.position.lerp(desiredCamera,1-Math.pow(.001,dt));
    camera.lookAt(cameraTarget);
    objective.rotation.y+=dt*.45; beacon.material.emissiveIntensity=1.1+Math.sin(performance.now()*.003)*.35;
    mapCtx.clearRect(0,0,144,144);mapCtx.fillStyle="#101820";mapCtx.fillRect(0,0,144,144);
    mapCtx.strokeStyle="#8b806b";mapCtx.lineWidth=7;mapCtx.beginPath();mapCtx.moveTo(72,5);mapCtx.lineTo(72,139);mapCtx.stroke();
    mapCtx.strokeStyle="#8c806c";mapCtx.lineWidth=4;
    for(let i=0;i<7;i++){const y=18+i*18;mapCtx.strokeRect(16,y,28,12);mapCtx.strokeRect(100,y,28,12);}
    mapCtx.fillStyle="#d8ae70";mapCtx.beginPath();mapCtx.arc(THREE.MathUtils.clamp(72+(objective.position.x-player.position.x)*2.1,4,140),THREE.MathUtils.clamp(72+(objective.position.z-player.position.z)*2.1,4,140),4,0,Math.PI*2);mapCtx.fill();
    mapCtx.fillStyle="#e9eee9";mapCtx.beginPath();mapCtx.arc(72,72,3.5,0,Math.PI*2);mapCtx.fill();
    mapCtx.strokeStyle="#dce4e4";mapCtx.lineWidth=1.5;mapCtx.beginPath();mapCtx.moveTo(72,72);mapCtx.lineTo(72+Math.sin(player.rotation.y)*9,72-Math.cos(player.rotation.y)*9);mapCtx.stroke();
    const canInteract=nearObjective()||(missionStep===1&&nearObject(npc.position,3.1))||(missionStep===2&&!componentCollected&&nearObject(pickup.position,2.6));
    prompt.classList.toggle("hidden",!canInteract||complete);
    if(!componentCollected){pickup.rotation.y+=dt*.7;pickup.position.y=.04+Math.sin(performance.now()*.002)*.07;}
    if(performance.now()-lastDialogue>5200)npcPanel.classList.add("hidden");
    composer.render();
  }
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);});
  loading.classList.add("hidden"); animate();
} catch(err) {
  loading.classList.add("hidden"); errorBox.classList.remove("hidden");
  errorBox.textContent="KHAOS failed to initialize: "+(err?.message||String(err));
  console.error(err);
}
function sixty(){return 60;}
