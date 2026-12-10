// 1. Დაბეჭდეთ რიცხვები 2 დან 8 მდე
for (let index=2; index<=8; index++)
{
    console.log(index)
}


// 2. 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
for (let index=5; index<=35; index+=4)
{console.log(index)}


// 3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი
let order = 1
for (index=3; index<=8; index++)
{console.log(order*=index)}


//4. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)
let person =  
    {firstName:"sofi",
     lastName:"dokhnadze",
     age:24
    }
    console.log(person.firstName, person.lastName)


// 5. დაბეჭდეთ ბონუსი: თუ 
// ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
// ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
// თუ ხელფასი 5000 მეტია - ბონუსი არის 0
let salary =5000
if (salary === 1000)
{console.log ("ბონუსი არის", salary*20/100)}
else if (salary>=1000 && salary <2000)
{console.log("ბონუსი არის", salary *10/100 )}
else if (salary>=2000 && salary<5000)
{console.log("ბონუსი არის", salary*5/100)}
else if (salary>=5000) {console.log("ბონუსი არის 0")}
else console.log("დაუზუსტებელი")


// 6. დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.
 let fruits = ["apple", "banana", "orange"]
 console.log(fruits[0])
 console.log(fruits[1])
 console.log(fruits[2])


//7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits
fruits.unshift("grapes")
fruits.push("pineapples")
console.log(fruits)


//8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი
let total=0
for (let number=1; number<34; number++)
{total += number}
{console.log(total)}