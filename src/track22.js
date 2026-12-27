const pi=Math.PI
export const track=(t,r=35.5)=>{
 const a=96,l=2*a+2*pi*r
 let u=((t%1)+1)%1*l
 if(u<a)return [-454+u,-1620-r]
 u-=a
 if(u<pi*r)return [-358+Math.sin(u/r)*r,-1620-Math.cos(u/r)*r]
 u-=pi*r
 if(u<a)return [-358-u,-1620+r]
 u-=a
 return [-454-Math.sin(u/r)*r,-1620+Math.cos(u/r)*r]
}
