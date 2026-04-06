let number:number =10
let name:string = "hello world"
let number1:number = 3.14
let check:boolean = true

console.log(number)
console.log(name)
console.log(number1)
console.log(check)

// toán tử 
// sosanh
// toán tử nối nhiều đk && ||
let number2 = 3
let number3 = 3
let sum = number2 + number3
console.log("tổng hai số:", sum)

number2 += 3 //n2+n3
number2++ // n2+1
++number2
// -, +, -=, --
let number4= 10
let number5= 2
let devive= number4 - number5
console.log("phép trừ 2 số là:", devive)

number4 -= 3
number4--
--number4

// *, *=
let number6 =5
let number7 = 10
let multiple = number6*number7
console.log("tổng 2 số:", multiple)
number6 *= 3
console.log(number6)

//luỹ thừa 
number7 =number7**2//n7 mũ 2
console.log("luỹ thừa 7 của 2 là:", number7)

// chia lấy giá trị chính xác, % chia lấy dư
let number8= 20
let number9= 7
let chiacx= number8 / number9
console.log("kết quả chínnh xác:", chiacx)
// chia lấy số dư
let chiadu = number8 % number9
console.log("kết quả chínnh xác:", chiadu)


// temple string
let result= `Kết quả chính xác của ${number8}và${number9}là: ${chiacx}`
console.log(result)

let ten = "Trọng"
let tuoi = 26
let longResult =`
Xin chào ${ten},
Tôi ${tuoi} tuổi
`
console.log(longResult)