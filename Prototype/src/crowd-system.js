// Lightweight GPU-instanced civilian crowd for the Old Bazaar prototype.
export function createCrowd(THREE, scene) {
  const COUNT = 32;
  const bodyGeometry = new THREE.CapsuleGeometry(0.23, 0.62, 3, 7);
  const headGeometry = new THREE.SphereGeometry(0.145, 8, 7);
  const bodyMaterial = new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0.02 });
  const headMaterial = new THREE.MeshStandardMaterial({ color: 0x987457, roughness: 0.92 });
  const bodies = new THREE.InstancedMesh(bodyGeometry, bodyMaterial, COUNT);
  const heads = new THREE.InstancedMesh(headGeometry, headMaterial, COUNT);
  bodies.castShadow = true; bodies.receiveShadow = true;
  heads.castShadow = true; heads.receiveShadow = true;
  bodies.frustumCulled = false; heads.frustumCulled = false;
  scene.add(bodies, heads);
  const agents = [];
  const colors = [0x303d48,0x59604b,0x6a5142,0x454b55,0x78684f,0x29343a,0x625e68,0x3e554f];
  let seed = 19371;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const dummy = new THREE.Object3D();
  for (let i=0;i<COUNT;i++) {
    const x = -9.5 + rand()*19;
    const z = -38 + rand()*62;
    agents.push({x,z,yaw:rand()*Math.PI*2,speed:.42+rand()*.32,phase:rand()*Math.PI*2,
      tx:-9+rand()*18,tz:-38+rand()*62,wait:rand()*2});
    bodies.setColorAt(i,new THREE.Color(colors[i%colors.length]));
  }
  function update(dt, playerPosition) {
    for (let i=0;i<COUNT;i++) {
      const a=agents[i];
      let dx=a.tx-a.x, dz=a.tz-a.z, dist=Math.hypot(dx,dz);
      if(dist<1.1 || a.wait>0) {
        a.wait-=dt;
        if(a.wait<=0) { a.tx=-9+rand()*18; a.tz=-38+rand()*62; a.wait=.2+rand()*1.1; }
      } else {
        dx/=dist; dz/=dist;
        // Gentle personal-space steering keeps pedestrians from stacking together.
        let sx=0,sz=0;
        for(let j=0;j<COUNT;j++) if(i!==j) {
          const ox=a.x-agents[j].x, oz=a.z-agents[j].z, d2=ox*ox+oz*oz;
          if(d2>0.001 && d2<1.15) { const inv=1/Math.sqrt(d2); sx+=ox*inv*(1.15-Math.sqrt(d2)); sz+=oz*inv*(1.15-Math.sqrt(d2)); }
        }
        const px=a.x-playerPosition.x, pz=a.z-playerPosition.z, pd=Math.hypot(px,pz);
        if(pd<1.8 && pd>.001) { sx+=px/pd*1.8; sz+=pz/pd*1.8; }
        const vx=dx+sx*1.5, vz=dz+sz*1.5, vl=Math.hypot(vx,vz)||1;
        a.x=THREE.MathUtils.clamp(a.x+vx/vl*a.speed*dt,-10.2,10.2);
        a.z=THREE.MathUtils.clamp(a.z+vz/vl*a.speed*dt,-41,28);
        a.yaw=Math.atan2(vx,vz);
        if(a.x<=-10 || a.x>=10 || a.z<=-40 || a.z>=27) { a.tx=-9+rand()*18; a.tz=-38+rand()*62; }
      }
      a.phase+=dt*(a.speed*5);
      const moving=a.wait<=0;
      const bob=moving?Math.abs(Math.sin(a.phase))*.045:0;
      dummy.position.set(a.x,.98+bob,a.z); dummy.rotation.set(0,a.yaw,0);
      dummy.scale.set(1,1,1); dummy.updateMatrix(); bodies.setMatrixAt(i,dummy.matrix);
      dummy.position.set(a.x,1.77+bob,a.z); dummy.scale.set(1,1,1); dummy.updateMatrix(); heads.setMatrixAt(i,dummy.matrix);
    }
    bodies.instanceMatrix.needsUpdate=true; heads.instanceMatrix.needsUpdate=true;
  }
  return { update, count: COUNT, dispose() { scene.remove(bodies,heads); bodyGeometry.dispose(); headGeometry.dispose(); bodyMaterial.dispose(); headMaterial.dispose(); } };
}
