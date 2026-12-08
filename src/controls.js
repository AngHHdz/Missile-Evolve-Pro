const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class Controls{
 constructor(element){this.x=0;this.y=0;this.keys=new Set();this.pointer=null;
 window.addEventListener("keydown",e=>{this.keys.add(e.key.toLowerCase());if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault()});
 window.addEventListener("keyup",e=>this.keys.delete(e.key.toLowerCase()));
 element.addEventListener("pointerdown",e=>{this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY};element.setPointerCapture(e.pointerId)});
 element.addEventListener("pointermove",e=>{if(this.pointer?.id===e.pointerId){this.x=clamp((e.clientX-this.pointer.x)/100,-1,1);this.y=clamp((this.pointer.y-e.clientY)/100,-1,1)}});
 const reset=e=>{if(this.pointer?.id===e.pointerId){this.pointer=null;this.x=0;this.y=0}};
 element.addEventListener("pointerup",reset);element.addEventListener("pointercancel",reset)}
 read(){const left=this.keys.has("a")||this.keys.has("arrowleft"),right=this.keys.has("d")||this.keys.has("arrowright"),up=this.keys.has("w")||this.keys.has("arrowup"),down=this.keys.has("s")||this.keys.has("arrowdown");return{x:clamp((right?1:0)-(left?1:0)+this.x,-1,1),y:clamp((up?1:0)-(down?1:0)+this.y,-1,1)}}
}