//class的使用

class Person{
    age!: number//age!是放过当前这个age“类属性是否已经初始化”
    gender ='male'
}
const k = new Person()
k.age
console.log(k.gender)



//（1）构造函数 不能有返回值类型
//构造函数是为了完成实例属性的初始化this.Age=Age
//                               this.Gender=Gender
 class Person3{
    Age:number
    Gender:string
    constructor(Age:number,Gender:string) {
    this.Age=Age
    this.Gender=Gender
    }
}
const L = new Person3(18,'male')
console.log(L.Age,L.Gender)

//（2）实例方法
class Point{
    x=10
    y=10

    scale(n:number){
        this.x*=n
        this.y*=n
    }
}
const jb=new Point()
jb.scale(100)
console.log(jb.x,jb.y)

//(3) 类的继承
/*子类man继承了父类Movement，则man的实例对象Man就同时有了父类
Movement和子类man的属性和方法*/
class Movement{
    move(){console.log('Drive slow')}
}
class man extends Movement{
    pig='Pig'
    name(){console.log('Homi')}
}
const Man=new man()
Man.move()
Man.name()
console.log(Man.pig)



//(4)实现 类实现接口
//就是用类来实现接口的属性和方法，其中类和接口之间用implements来连接
interface Singable{
    sing():void
    name:string
} 
class Somebody implements Singable{
    name = 'Kanye'
    sing(){
        console.log('Everthing im not made everting i am')
    }
}
const som=new Somebody
console.log(som.name)
som.sing()


/*(5)类成员可见性
    public表示公有的、公开的，可以在任何地方被访问
    protected 表示受保护的，仅在当前类和子类中可见
    private 表示私有，只在当前类中可见，对实例对象和子类都不可见*/
class singer{
    public Name(){
        console.log('方大同')
    }
}
const s=new singer()
s.Name()
class song{
    //受保护的words1
    protected words1(){
        console.log('有情有义有时也有...')
    }
    private words3(){
        console.log('要感谢这小小虫')
    }
    public words2(){
        console.log('是我把黑键当你的手')
    }
}

class singers extends song{
    judgement(){
        this.words1()//从这里体现了protected的变量在子类中可见
        console.log(' is good')
    }
   
}
const so=new song()
so.words2()//在so类中就无法使用words1（）方法。
const si=new singers()



//（6）只读修饰符
class csgo{
    readonly goat:string = 's1mple'

    constructor(goat:string){
        this.goat=goat
    }

    setgoat(){
       //goat只读，所以不能更改
       //this.goat='zwyoo'
    }
}


/*类型兼容性 两种类型系统
1.结构化类型系统（鸭子类型）
2.标明型结构系统

*/
// let arr=['a','b','c']
// //在使用回调传输时就完成了类型兼容性（item直接有了string类）
// arr.forEach( item => {}){}
//(1)两个类的兼容性表示
class poinT{
    xx:number=1
    yy:number=10
}
class poinT2{
    xx:number=1
    yy:number=10
}
class poinT3{
    xx:number=1
    yy:number=10
    zz:number=100
}
const op:poinT = new poinT2()//没有报错，说明此系统认为两者属于同一类型。
const op2:poinT = new poinT3()//成员多的可以赋值给成员少的。因为poinT3的成员数多余
                              //poinT 所以poinT可以获取到xx，yy



//(2)接口间的兼容性
//不演示了，整体上接口interface与class一样的兼容性
interface numberbag1{num1:number;num2:number}
interface numberbag2{num1:number;num2:number}
interface numberbag3{num1:number;num2:number;num3:number}

let test1:numberbag1
let test2:numberbag2 
let test3:numberbag3

// 接口与class之间也能兼容
class numberbag{
    num1:number=1
    num2=2
    num3=3
}
test2 = new numberbag



//(3)函数间的兼容性
/* 参数少的可以赋值给参数多的.以我的理解来看
因为函数在运行时需要各个参数调用，较少参数的
函数因为没有额外的参数位置，所以不能被参数多的赋值 */
type F1 = (a:number) =>void
type F2 = (a:number,b:number)=>void

let f1:F1=(a:number) =>{}
let f2:F2=f1
