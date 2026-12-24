import * as T from './three.module.js'
export function makeRenderer(){
 const canvas=document.createElement('canvas')
 if(canvas.getContext('webgl2',{antialias:true,alpha:true}))return new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 const ctx=canvas.getContext('2d'),tmp=document.createElement('canvas'),out=tmp.getContext('2d'),matrix=new T.Matrix4(),pv=new T.Matrix4()
 let width,height,w,h,depth,img,pixels
 const linear=new Uint8Array(4097)
 for(let i=0;i<=4096;i++){let c=i/4096;linear[i]=255*(c<.0031308?12.92*c:1.055*c**(1/2.4)-.055)}
 function srgb(n){return linear[Math.min(4096,n*4096|0)]}
 function render(scene,camera,moving){
 const ratio=moving?.86:1.85
 let W=width*ratio|0,H=height*ratio|0
 if(w!==W||h!==H){
 tmp.width=w=W;tmp.height=h=H;depth=new Float32Array(w*h);img=out.createImageData(w,h);pixels=new Uint32Array(img.data.buffer)}
 depth.fill(10);pixels.fill(0)
 scene.updateMatrixWorld();camera.updateMatrixWorld();pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 scene.traverse(obj=>{
 if(!obj.isMesh)return
 matrix.multiplyMatrices(pv,obj.matrixWorld)
 let m=matrix.elements,g=obj.geometry,p=g.attributes.position.array,c=g.attributes.color?.array,index=g.index?.array,uv=g.attributes.uv?.array,tex=obj.material.map?.image,shade=obj.userData.cloth?1:obj.material.color.r
 if(tex&&!tex.buf)tex.buf=new Uint32Array(tex.getContext('2d').getImageData(0,0,tex.width,tex.height).data.buffer)
 let v=g.screen??=new Float32Array(p.length)
 for(let j=0;j<p.length;j+=3){
 let x=p[j],y=p[j+1],z=p[j+2]
 v[j]=(m[0]*x+m[4]*y+m[8]*z+m[12]+1)*w*.5
 v[j+1]=(1-m[1]*x-m[5]*y-m[9]*z-m[13])*h*.5
 v[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
 }
 for(let j=0;j<(index?index.length:p.length/3);j+=3){
 let A=index?index[j]*3:j*3,B=index?index[j+1]*3:A+3,C=index?index[j+2]*3:A+6
 let x=v[A],y=v[A+1],z=v[A+2],bx=v[B]-x,by=v[B+1]-y,bz=v[B+2]-z,cx=v[C]-x,cy=v[C+1]-y,cz=v[C+2]-z
 let det=bx*cy-by*cx;if(Math.abs(det)<.008)continue
 let xmin=Math.max(0,Math.ceil(Math.min(x,v[B],v[C]))),xmax=Math.min(w-1,Math.floor(Math.max(x,v[B],v[C]))),ymin=Math.max(0,Math.ceil(Math.min(y,v[B+1],v[C+1]))),ymax=Math.min(h-1,Math.floor(Math.max(y,v[B+1],v[C+1])))
 let color=tex?0:0xff000000|srgb(c[A]*shade)|(srgb(c[A+1]*shade)<<8)|(srgb(c[A+2]*shade)<<16)
 let du=cy/det,dv=-by/det
 for(let Y=ymin;Y<=ymax;Y++){
 let u=(xmin-x)*du-(Y-y)*cx/det,t=(xmin-x)*dv+(Y-y)*bx/det,k=Y*w+xmin
 for(let X=xmin;X<=xmax;X++,u+=du,t+=dv,k++){
 if(u<-.000001||t<-.000001||u+t>1.000001)continue
 let d=z+u*bz+t*cz;if(d>depth[k])continue
 if(tex){
 let a=A/3*2,b=B/3*2,f=C/3*2
 let U=uv[a]*(1-u-t)+uv[b]*u+uv[f]*t,V=uv[a+1]*(1-u-t)+uv[b+1]*u+uv[f+1]*t
 color=tex.buf[(U*(tex.width-1)|0)+((1-V)*(tex.height-1)|0)*tex.width]
 if(!(color>>>24))continue
 if(obj.userData.cloth){
  let factor=Math.sqrt(c[A]*(1-u-t)+c[B]*u+c[C]*t)
  color=0xff000000|Math.min(255,(color&255)*factor)|(Math.min(255,((color>>8)&255)*factor)<<8)|(Math.min(255,((color>>16)&255)*factor)<<16)
 }
 }
 depth[k]=d;pixels[k]=color
 }
 }
 }
 })
 out.putImageData(img,0,0);ctx.clearRect(0,0,width,height);ctx.drawImage(tmp,0,0,width,height)
 }
 return {domElement:canvas,setPixelRatio(){},setSize(x,y){canvas.width=width=x;canvas.height=height=y},render}
}
