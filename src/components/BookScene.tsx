import React,{useEffect,useRef} from 'react'
// @ts-ignore existing locked Three.js dependency
import * as T from 'three'
export function BookScene(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const el=ref.current;if(!el)return;let r:any;try{r=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return}
 const s=new T.Scene(),c=new T.PerspectiveCamera(35,1,.1,100);c.position.set(0,3,12);c.lookAt(0,0,0)
 r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);el.parentElement?.classList.add('axis-webgl')
 s.add(new T.HemisphereLight(0xfff8e7,0x51432f,2.5));const l=new T.DirectionalLight(0xffe4b0,4);l.position.set(-4,6,5);s.add(l)
 const g=new T.Group();s.add(g);const brass=new T.MeshStandardMaterial({color:0xb58b49,metalness:.65,roughness:.28});const dark=new T.MeshStandardMaterial({color:0x25334b,metalness:.3,roughness:.45})
 for(let i=0;i<8;i++){const ring=new T.Mesh(new T.TorusGeometry(1.45+i*.17,.025+(i%2)*.015,12,160),brass);ring.rotation.set(i*.49,i*.71,i*.21);g.add(ring);for(let j=0;j<8;j++){const a=j*Math.PI/4+i*.3;const node=new T.Mesh(new T.SphereGeometry(.055,16,12),dark);node.position.set(Math.cos(a)*(1.45+i*.17),Math.sin(a)*(1.45+i*.17),0);ring.add(node)}}
 const core=new T.Mesh(new T.IcosahedronGeometry(.9,3),new T.MeshStandardMaterial({color:0x263b58,roughness:.35,metalness:.35,wireframe:true}));g.add(core)
 const center=new T.Mesh(new T.SphereGeometry(.7,48,32),dark);g.add(center)
 const stand=new T.Mesh(new T.CylinderGeometry(.12,.18,1.1,32),brass);stand.position.y=-2.8;s.add(stand);const base=new T.Mesh(new T.CylinderGeometry(.9,1.05,.18,64),dark);base.position.y=-3.4;s.add(base)
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setSize(w,h);c.aspect=w/h;c.fov=w>900?35:52;c.setViewOffset(w,h,w>900?-w*.15:0,0,w,h);c.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(el);resize()
 let x=0,y=0,frame=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const move=(e:PointerEvent)=>{const b=el.getBoundingClientRect();x=(e.clientX-b.left)/b.width-.5;y=(e.clientY-b.top)/b.height-.5};el.addEventListener('pointermove',move)
 const tick=(ms:number)=>{if(!reduced){g.rotation.y=ms*.00012+x*.35;g.rotation.x+=(y*.25-g.rotation.x)*.04}r.render(s,c);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)
 return()=>{cancelAnimationFrame(frame);ro.disconnect();el.removeEventListener('pointermove',move);s.traverse((o:any)=>{o.geometry?.dispose();o.material?.dispose()});r.dispose();r.domElement.remove();el.parentElement?.classList.remove('axis-webgl')}
 },[]);return <div ref={ref} className="absolute inset-0 z-10" aria-hidden="true"/>
}
