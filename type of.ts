//获取变量的类型
console.log(typeof 'Hello TS')

let p = {x:1,y:2}


function formatPoint2(point:{x:number;y:number}){}
formatPoint2(p)

/* 比起上面的获取p类型的方法。typeof明显更加简便 */
function formatPoint(point:typeof p){}
