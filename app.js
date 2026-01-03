let Bill = +prompt("Enter your Bill: ")
let Payment = +prompt("Please pay your Bill: ")

let roundOff = Math.ceil(Bill)

let remainings = Payment - roundOff

let chocolate = 0

if (remainings >=5){
    for(let i = 5; i <=remainings; i = i+5){
        chocolate = chocolate + 1
    }
}

let change = remainings - (chocolate * 5)
alert(chocolate + " Chocolates " + "and " + "Rs. " + change)