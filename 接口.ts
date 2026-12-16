//接口 
interface Iperson{
    name:string
    age:number
    sayHi():void
}
let person2:Iperson = {
    name:'laofei',
    age:18,
    sayHi(){}
}

//接口的继承
interface Point2D{x:number;y:number}
interface Point3D extends Point2D{z:number}
 /*和interface Pointer3D{x:number;y:number;z:number}效果相同 */



//类型别名 可以给对象之外的类型指定别名
type IPerson = {
    name:string
    age:number
    sayHi():void
}

type numstr = number | string[]
