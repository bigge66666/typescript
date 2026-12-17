//类型断言来指定更加具体的类型 也就是说在普通的指定alink后加上
//as来指定一个更具体的类型（HTMLAnchorElement）
const alink = document.getElementById('link') as HTMLAnchorElement
alink.href
