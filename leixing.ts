
/*原始类型*/
let age2: number = 18
let myname: string = 'laofei'
let isLoading: boolean = false
let a:null = null
let b:undefined = undefined
let s:symbol = Symbol()

/*对象类型*/
//数组类型
let numbers:number[]=[1,2,3]
let strings1:string[]=['nihao']
let strings:Array<string>=['a','b','c']

let numbers2:number[]=[1,2,3,4,5]
let b2:boolean[]=[true,false,true]


//联合类型
let arr:(number | string)[]=[1,2,3,'a','b']
//不添加（），表示arr既可以是number类型也可以是string【】类型
let arr2:number | string[]=123
let arr3:number | string[]=['a','b','c']


//类型别名（自定义类型）
type CustomArray=(number | string)[]
let arr1: CustomArray=[1,'a',3,'b']


//函数类型 
function add(num1:number,num2:number):number{
    return num1 + num2
}
const add2 = (num1:number,num2:number):number => {
    return num1+num2
}
//add3写法尽量避免，太麻烦
const add3:(num1:number,num2:number) => number
 = (num1,num2)=>{
    return num1 + num2
}
console.log(add(1,2))
console.log(add2(3,4))
console.log(add3(5,6))


//void类型 如果函数没有返回值，那么函数返回值类型为 void.
function greet(name:string):void{
    console.log('Hello',name)
}
greet('laofei')


//函数可选参数类型   带问号即为可选值。
function myslice(start?:number,end?:number):void{
    console.log('起始索引:',start,'结束索引:',end)
}
myslice();
myslice(1)
myslice(1,10)

function myslice2(start:number,end?:number):void{
    console.log('起始索引:',start,'结束索引:',end)
}
/*myslice2()*/
myslice2(1)
myslice2(1,10)


//在可选参数函数中，第一个参数必须传，不能？可选
// function myslice3(start?:number,end:number):void{
//     console.log('起始索引:',start,'结束索引:',end)
// }



//对象类型
let person:{name:string;age:number;sayHi():void}={
    name:'laofei',
    age:19,
    sayHi(){}
}



//对象可选类型
function myAxios(config:{url:string;method?:string}){
    console.log(config)
}
myAxios({
    url:'laofei'
})