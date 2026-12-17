//枚举enum
enum Direction{up=100,down='dalao',left=2,right=100}

function changeDirection(direction:Direction){
    console.log(direction)
}
//访问枚举中的成员只需要用.语法,找到需要的成员
//枚举成员是有值的，默认是按照下标的顺序从0开始自增。
// 也可以手动给成员赋值.
//同时，枚举成员的值也可以是字符串。字符串枚举没有自增长行为。所以给定字符串的之后要给每个成员赋值
changeDirection(Direction.up)

