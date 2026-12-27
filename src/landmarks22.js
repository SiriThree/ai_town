export const gates=[
 ['紫气东来',0,19,0],['双桥',-5,-441,0],['主图',-12,-1048,-1.57],['学森路',24,-1224,-1.57],['电院',-160,-686,0],['生命学院',266,-325,0],['七餐',316,-585,0],['机动',-264,-175,0],['机动内庭',-264,-253,0],['思源湖',-304,-2024, -1.94]
]
export const palette=['#ac4939','#306993','#427762','#d28b2e','#765395','#30414f']
export const names=['赤枫','海蓝','青竹','琥珀','藤紫','墨色']
export const roomPattern=/^[\p{L}\p{N}_-]{1,18}$/u
export function pick(list,i){
 return Number.isSafeInteger(i)&&i>=0&&i<list.length?list.at(i):undefined
}
export const gateAt=i=>pick(gates,i)
