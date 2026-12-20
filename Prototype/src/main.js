import * as THREE from "three";
import { createDistrictMaterials } from "./materials.js";
import "./style.css";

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
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  root.prepend(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc9d8e2, 0x44372c, 1.8));
  const sun = new THREE.DirectionalLight(0xffd5a0, 3.2);
  sun.position.set(-28, 48, 20); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -48; sun.shadow.camera.right = 48;
  sun.shadow.camera.top = 48; sun.shadow.camera.bottom = -48;
  scene.add(sun);

  const mats = createDistrictMaterials();
  const buildingMeshes = [];
  const buildingColliders = [];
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
  player.position.set(0,0,18);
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
  function resolveBuildingCollision(position) {
    for (const bounds of buildingColliders) {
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
  addEventListener("keydown",e=>{keys.add(e.code); if(e.code==="KeyE" && nearObjective() && !complete){complete=true;toast.textContent="SIGNAL RECOVERED · OBJECTIVE COMPLETE";prompt.classList.add("hidden");}});
  addEventListener("keyup",e=>keys.delete(e.code));
  renderer.domElement.addEventListener("click",()=>renderer.domElement.requestPointerLock?.());
  document.addEventListener("pointerlockchange",()=>locked=document.pointerLockElement===renderer.domElement);
  document.addEventListener("mousemove",e=>{if(locked){yaw-=e.movementX*.0022;pitch=Math.max(-.55,Math.min(.25,pitch-e.movementY*.0017));}});
  function nearObjective(){return player.position.distanceTo(objective.position)<3.1;}
  const clock=new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate); const dt=Math.min(clock.getDelta(),.04);
    forward.set(-Math.sin(yaw),0,-Math.cos(yaw)); right.set(Math.cos(yaw),0,-Math.sin(yaw));
    const move=new THREE.Vector3();
    if(keys.has("KeyW"))move.add(forward); if(keys.has("KeyS"))move.sub(forward);
    if(keys.has("KeyD"))move.add(right); if(keys.has("KeyA"))move.sub(right);
    const moving=move.lengthSq()>0;
    const sprinting=keys.has("ShiftLeft");
    if(moving){
      move.normalize();
      const previousX=player.position.x, previousZ=player.position.z;
      player.position.addScaledVector(move,dt*(sprinting?7:4.2));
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
    rig.position.y=THREE.MathUtils.damp(rig.position.y,moving?Math.abs(gait)*.045:0,12,dt);
    rig.rotation.z=THREE.MathUtils.damp(rig.rotation.z,moving?(sprinting?-.035:-.018):0,10,dt);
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
    prompt.classList.toggle("hidden",!nearObjective()||complete);
    renderer.render(scene,camera);
  }
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
  loading.classList.add("hidden"); animate();
} catch(err) {
  loading.classList.add("hidden"); errorBox.classList.remove("hidden");
  errorBox.textContent="KHAOS failed to initialize: "+(err?.message||String(err));
  console.error(err);
}
function sixty(){return 60;}
