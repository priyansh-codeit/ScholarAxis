import React, {useEffect,useRef} from 'react'
// @ts-ignore Three is provided by the existing locked dependency.
import * as T from 'three'
export function BookScene(){
 const host=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const el=host.current;if(!el)return
 let renderer:any
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return}
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.1,100)
 camera.position.set(5.2,4.8,7);camera.lookAt(0,1.45,0)
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true
 el.appendChild(renderer.domElement);el.parentElement?.classList.add('axis-webgl')
 scene.add(new T.HemisphereLight(0xfff7e8,0x887766,2))
 const light=new T.DirectionalLight(0xffe4c8,3);light.position.set(-4,8,5);light.castShadow=true;light.shadow.mapSize.set(2048,2048);light.shadow.camera.left=-6;light.shadow.camera.right=6;light.shadow.camera.top=6;light.shadow.camera.bottom=-6;light.shadow.bias=-.0003;scene.add(light)
 const group=new T.Group();scene.add(group)
 const textures:any[]=[]
 function texture(circuit:boolean){
 const c=document.createElement('canvas');c.width=1024;c.height=640;const x=c.getContext('2d')!;x.fillStyle='#eee8db';x.fillRect(0,0,1024,640)
 x.strokeStyle='#a69c8b';x.lineWidth=1
 for(let i=0;i<25;i++){x.beginPath();x.moveTo(40,30+i*23);x.lineTo(960-(i%4)*65,30+i*23);x.stroke()}
 for(let i=0;i<4;i++){x.strokeRect(70+i*230,110,170,140)}
 if(circuit){x.strokeStyle='#ffbd8c';x.shadowColor='#ff8145';x.shadowBlur=18;x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(60+i*30,70);x.lineTo(60+i*30,280+i*20);x.lineTo(550+i*30,280+i*20);x.lineTo(550+i*30,500);x.lineTo(950,500);x.stroke()}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;textures.push(t);return t
 }
 const paper=texture(false), circuit=texture(true)
 const cover=new T.Mesh(new T.BoxGeometry(4.5,.13,2.8),new T.MeshStandardMaterial({color:0xa56b4d}));cover.castShadow=true;cover.receiveShadow=true;group.add(cover)
 for(const side of [-1,1]){
 const geo=new T.PlaneGeometry(2.18,2.65,32,12);geo.rotateX(-Math.PI/2);const a=geo.attributes.position
 for(let i=0;i<a.count;i++){const u=(a.getX(i)+1.09)/2.18;const v=side===1?u:1-u;a.setY(i,.14+.22*Math.sin(v*Math.PI)+.05*(1-v))}
 geo.computeVertexNormals()
 for(let j=0;j<12;j++){const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:paper,side:T.DoubleSide,roughness:.85}));mesh.position.set(side*1.09,j*.012,0);mesh.receiveShadow=true;group.add(mesh)}
 }
 const layers:any[]=[]
 for(let i=0;i<6;i++){const m=new T.Mesh(new T.PlaneGeometry(3.8,2.45),new T.MeshStandardMaterial({map:circuit,emissiveMap:circuit,emissive:0xffae80,emissiveIntensity:.12,side:T.DoubleSide,transparent:true,opacity:.94,roughness:.7}));m.rotation.x=-Math.PI/2;m.position.y=.65+i*.42;m.castShadow=true;m.receiveShadow=true;group.add(m);layers.push(m)}
 const floor=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.16}));floor.rotation.x=-Math.PI/2;floor.position.y=-.09;floor.receiveShadow=true;scene.add(floor)
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w>900?24:42;camera.setViewOffset(w,h,w>900?-w*.12:0,0,w,h);camera.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(el);resize()
 let x=0,y=0,frame=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();x=(e.clientX-r.left)/r.width-.5;y=(e.clientY-r.top)/r.height-.5};el.addEventListener('pointermove',move)
 const tick=(ms:number)=>{if(!reduced){group.rotation.y+=(x*.35-group.rotation.y)*.06;group.rotation.z+=(y*.12-group.rotation.z)*.06;layers.forEach((m,i)=>m.position.y=.65+i*.42+Math.sin(ms*.0015+i*.5)*.055)}renderer.render(scene,camera);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)
 return()=>{cancelAnimationFrame(frame);ro.disconnect();el.removeEventListener('pointermove',move);scene.traverse((o:any)=>{o.geometry?.dispose();o.material?.dispose()});textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove();el.parentElement?.classList.remove('axis-webgl')}
 },[])
 return <div ref={host} className="absolute inset-0 z-10" aria-hidden="true"/>
}
