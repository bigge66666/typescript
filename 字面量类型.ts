let str1='Hello TS'
/* const 定义的是常量 它的值不能变化 所以它的类型是'Hello TS'
而不是string */
const str2='Hello TS'

//const 应用在明确的可选值列表
function changedirection(direction:'up'|'down'|'left'|'right'){
    console.log(direction)
}
changedirection('left')