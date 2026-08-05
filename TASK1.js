// Task 1
console.log("JS is running successfully");


// Task 2
alert("Ready to practice!");

// Task 3
var productName = "Laptop";
var price = 15000;
var isAvailable = true;

console.log(productName, typeof productName);
console.log(price, typeof price);
console.log(isAvailable, typeof isAvailable);


// Task 4
document.getElementById("mainTitle").innerText = "Practice Time";


// Task 5
var city = "Cairo";
var country = "Egypt";

var result5 = city + ", " + country;
console.log(result5);


// Task 6
var result6 = `Location: ${city} - ${country}`;
console.log(result6);


// Task 7
var itemPrice = 120;
var quantity = 3;

var total = itemPrice * quantity; 
var change = 400 - total;          
var division = total / quantity;  
var remainder = total % quantity; 
var power = quantity ** 2;        

console.log("total", total);
console.log(" change", change);
console.log("total multiplication", total);
console.log("division", division);
console.log(" remainder", remainder);
console.log("power", power);

// Task 8
var userColor = prompt("what is your favorite color?");
console.log(`Your favorite color is: ${userColor}`);

// Task 9
var score = 20;
var textScore = "20";

console.log(score == textScore);  
console.log(score === textScore); 

// Task 10
var input = prompt("Enter the quantity");

var num1 = Number(input);
console.log(num1, typeof num1);

var num2 = parseInt(input);
console.log(num2, typeof num2);

var num3 = +input;
console.log(num3, typeof num3);


// Task 11
var fruits = ["apple", "banana", "mango"];

console.log(fruits[1]); 
fruits[1] = "orange";
fruits.push("grape");
console.log(fruits);


// Task 12
var course = {
  title: "JavaScript Intro",
  hours: 10,
  level: "Beginner"
};

course.title = "Advanced JavaScript";

console.log(course.hours);

console.log(course);


// Task 13
var hasAccount = true;
var isVerified = false;

console.log(hasAccount && isVerified); 
console.log(hasAccount || isVerified); 
console.log(!isVerified);  

// Task 14

var balance = 50;
balance += 30; 
balance *= 2;  
balance -= 20; 
console.log(balance); 

// Task 15
var hotelName = prompt("Name hotel");
var nights = prompt(" number of days");
var isConfirmed = confirm(" reservation"); 

var bookingInfo = `Hotel: ${hotelName}, Nights: ${nights}, Confirmed: ${isConfirmed}`;

alert(bookingInfo);
console.log(bookingInfo);


// Task 16 
console.log(2 + 8 + "0"); 
console.log("2" + 8 + 0); 
console.log(2 + "8" + 0); 


// Task 17
var city1 = "Alex";
var city2 = city1;
city2 = "Giza";
console.log(city1, city2);

var car1 = { brand: "Toyota" };
var car2 = car1;
car2.brand = "Honda";
console.log(car1, car2); 


var car1 = { brand: "Toyota" };
var car2 = Object.assign({}, car1);
car2.brand = "Honda"; 

console.log(car1); 
console.log(car2);



// Task 18
var mixedBag = ["Hello", 100, true, null, undefined, { name: "Ahmed" }, [1, 2, 3]];

console.log(typeof mixedBag[0]); 
console.log(typeof mixedBag[1]);
console.log(typeof mixedBag[2]); 
console.log(typeof mixedBag[3]); 
console.log(typeof mixedBag[4]); 
console.log(typeof mixedBag[5]); 
console.log(typeof mixedBag[6]); 

// Task 19
var customerName = prompt("enter the name");
var orderPriceInput = prompt("enter price");
var isPaid = confirm(" confirmation");

var orderPrice = parseFloat(orderPriceInput);

var message = `customerName` ${customerName}price ${orderPrice} |  paid: ${isPaid ? "}`;

console.log(message);
alert(message);
document.getElementById("result").innerText = message;


// Task 20: Two Numbers Report
var num1 = parseFloat(prompt("enter num1"));
var num2 = parseFloat(prompt("enter num2:"));

var sum = num1 + num2;
var difference = num1 - num2;
var product = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;
var power = num1 ** num2;

var report = `${num1} + ${num2} = ${sum}\n` +
             `${num1} - ${num2} = ${difference}\n` +
             `${num1} * ${num2} = ${product}\n` +
             `${num1} / ${num2} = ${division}\n` +
             `${num1} % ${num2} = ${modulus}\n` +
             `${num1} ** ${num2} = ${power}`;

console.log(report);


// Task 21
var a = 40;
var b = 50;
var c = "60";
var d = 30;
var e = 30;

c = parseFloat(c);

console.log(a + b + c + d + e); 

// Task 22
function makeInvoiceLine(item, qty, paid) {
  return `Invoice => Item: ${item} | Qty: ${qty} | Paid: ${paid}`;
}

var userItem = prompt(" item");
var userQty = prompt("qty");
var userPaid = confirm("paid");

var invoiceResult = makeInvoiceLine(userItem, userQty, userPaid);
document.getElementById("result").innerText = invoiceResult;


// Task 23
function saveUsername() {
 
  var usernameInput = document.getElementById("username").value;
  var resultElement = document.getElementById("result");
  if (usernameInput === "") {
    resultElement.innerText = "Username is required";
  } else {
    resultElement.innerText = `Saved successfully: ${usernameInput}`;
    var userObj = {
      username: usernameInput,
      status: "saved"
    };
    console.log(userObj);
  }
}


// Task 24
var a = "15";
var b = 15;
var c = null;
var d;
var e = [15];
var f = { value: 15 };

console.log(`${a} | ${typeof a} | ${a == 15} | ${a === 15}`);
console.log(`${b} | ${typeof b} | ${b == 15} | ${b === 15}`);
console.log(`${c} | ${typeof c} | ${c == 15} | ${c === 15}`);
console.log(`${d} | ${typeof d} | ${d == 15} | ${d === 15}`);
console.log(`${e} | ${typeof e} | ${e == 15} | ${e === 15}`);
console.log(`${f} | ${typeof f} | ${f == 15} | ${f === 15}`);


// Task 25
var productName = prompt("Enter product name:");
var brand = prompt("Enter brand:");
var priceInput = prompt("Enter price:");
var category = prompt("Enter category:");
var inStock = confirm("Is this product in stock?");
var price = parseFloat(priceInput);
var productInfo = {
  productName: productName,
  brand: brand,
  price: price,
  category: category,
  inStock: inStock
};
var message = `Product: ${productInfo.productName} | Brand: ${productInfo.brand} | Price: $${productInfo.price} | Category: ${productInfo.category} | In Stock: ${productInfo.inStock}`;
alert(message);
console.log(productInfo);
document.getElementById("result").innerText = message;
document.getElementById("mainTitle").innerText = `Product Details: ${productInfo.productName}`;
var firstLetter = productName[0];
console.log(`First letter of product name: ${firstLetter}`);




