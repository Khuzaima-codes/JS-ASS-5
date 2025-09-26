// Q1
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName + " " + lastName;
// document.write("Hello " + fullName + "<br>");

// Q2
// var mobile = prompt("Enter your favorite mobile phone model:");
// document.write("My favorite phone is: " + mobile + "<br>");
// document.write("Length of string: " + mobile.length + "<br>");

// Q3
// var word1 = "Pakistani";
// document.write("String: " + word1 + "<br>");
// document.write("Index of 'n': " + word1.indexOf("n") + "<br>");

// Q4
// var word2 = "Hello World";
// document.write("String: " + word2 + "<br>");
// document.write("Last index of 'l': " + word2.lastIndexOf("l") + "<br>");

// Q5
// document.write("String: " + word1 + "<br>");
// document.write("Character at index 3: " + word1.charAt(3) + "<br>");

// Q6
// var fullName2 = firstName.concat(" ", lastName);
// document.write("Hello (using concat): " + fullName2 + "<br>");

// Q7
// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity + "<br>");

// Q8
// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var newMessage = message.replace(/and/g, "&");
// document.write("Message: " + message + "<br>");
// document.write("After replacement: " + newMessage + "<br>");

// Q9
// var str = "472";
// var num = Number(str);
// document.write("Value: " + str + "<br>Type: " + typeof str + "<br>");
// document.write("Value: " + num + "<br>Type: " + typeof num + "<br>");

// Q10
// var input1 = prompt("Enter some text:");
// document.write("User input: " + input1 + "<br>");
// document.write("Upper case: " + input1.toUpperCase() + "<br>");

// Q11
// var input2 = prompt("Enter some text:");
// var titleCase = input2.charAt(0).toUpperCase() + input2.slice(1).toLowerCase();
// document.write("User input: " + input2 + "<br>");
// document.write("Title case: " + titleCase + "<br>");

// Q12
// var num2 = 35.36;
// var str2 = num2.toString().replace(".", "");
// document.write("Number: " + num2 + "<br>");
// document.write("Result: " + str2 + "<br>");

// Q13
// var username = prompt("Enter your username:");
// var invalidChars = [33, 44, 46, 64]; // ! , . @
// var isValid = true;
// for (var i = 0; i < username.length; i++) {
//     if (invalidChars.includes(username.charCodeAt(i))) {
//         isValid = false;
//         break;
//     }
// }
// if (!isValid) {
//     alert("Please enter a valid username without special characters [@ . , !]");
// } else {
//     document.write("Username: " + username + "<br>");
// }

// Q14
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var searchItem = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// var found = false;
// for (var j = 0; j < A.length; j++) {
//     if (A[j].toLowerCase() === searchItem) {
//         found = true;
//         break;
//     }
// }
// if (found) {
//     document.write(searchItem + " is available at index " + j + " in our bakery.<br>");
// } else {
//     document.write("We are sorry. " + searchItem + " is not available in our bakery.<br>");
// }

// Q15
// var password = prompt("Enter your password:");
// if (password.length < 6) {
//     alert("Password must be at least 6 characters long.");
// } else if (!isNaN(password.charAt(0))) {
//     alert("Password should not start with a number.");
// } else if (!(/[A-Za-z]/.test(password) && /[0-9]/.test(password))) {
//     alert("Password must contain both letters and numbers.");
// } else {
//     document.write("Valid Password<br>");
// }

// Q16
// var university = "University of Karachi";
// var arr = university.split("");
// for (var k = 0; k < arr.length; k++) {
//     document.write(arr[k] + "<br>");
// }

// Q17
// var input3 = prompt("Enter some text:");
// document.write("User input: " + input3 + "<br>");
// document.write("Last character: " + input3.charAt(input3.length - 1) + "<br>");

// Q18
// var text = "The quick brown fox jumps over the lazy dog";
// var lowerText = text.toLowerCase();
// var count = (lowerText.match(/the/g) || []).length;
// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'<br>");
