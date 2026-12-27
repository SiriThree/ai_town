import {centerX} from './road.js'
export function traversable(x,z,collision){
 if((x> -416&&x< -146&&z> -296&&z<14)||(x>145&&x<660&&z> -365&&z< -12)||(x> -633&&x< -237&&z> -1100&&z< -506)||(x> -88&&x<422&&z< -1750&&z> -2300))return !collision(x,z,.42)
 if((x>420&&x<656&&z< -1610&&z> -1850)||(x> -275&&x< -75&&z< -835&&z> -1090))return !collision(x,z,.42)
 if((x>194&&x<646&&z< -2030&&z> -2300)||(x>434&&x<647&&z< -600&&z> -1070))return !collision(x,z,.42)
 if(x> -288&&x< -30&&z< -635&&z> -851)return !collision(x,z,.42)
 if((x>146&&x<440&&z< -260&&z> -2100||x< -262&&x> -397&&z< -529&&z> -1100))return !collision(x,z,.42)
 if((x>155&&x<993&&z< -283&&z> -1330||x< -350&&x> -555&&z< -255&&z> -640))return !collision(x,z,.42)
 if(x>-493&&x< -82&&z< -1077&&z> -1384)return !collision(x,z,.42)
 if(z<=-1414||x< -190&&z< -1350){
   if(collision(x,z,.42))return false
   if(x< -110&&x> -507&&z>-1785&&z< -1350){
     if(z>=-1571&&z<=-1509)return Math.abs(x+223)<7.3
     return z< -1509||x< -190
   }
   if(z>-1613)return z>-1468?x>140&&x<159:Math.abs(x-centerX(z))<5.58
   if(z>-1785)return x>(z< -1650?-505:-188)&&x<160
   return x>-567&&x< -102&&z>-2110
 }
 return x>(z<-112?-370:-150)&&x<(z<-112?167:82)&&z<30.5&&z>-1414&&(z>-690||x> -90&&x<161)&&!collision(x,z,.42)}
