//ts中某些地方没有明确指出类型，ts会自行提供推论
let age = 18
/*可以发现它自带number。但不推荐 因为ts本身就是因为
带有明确类型所以避免错误以及可后续更改 */

//如果没有声明变量没有添加初始值 建议添加类型
let a:number
a=19


//此function没有类型也可
function add9(num1:number,num2:number){
    return num1+num2
}