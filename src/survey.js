const a=-.328,b=.945,q=a*a+b*b
export const project=(x,z)=>({east:a*x+b*z,south:-b*x+a*z})
export const local=(east,south)=>({x:(a*east-b*south)/q,z:(b*east+a*south)/q})
export const cell=(x,z)=>[Math.floor(x/48),Math.floor(z/48)].join(',')
