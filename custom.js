// // ----------------DAY1 BASIC JAVASCRIPT--------------------------------

// //alert("Welcome to my World")

// // var fullname="Cmoon Rai";
// // var address= "Dhankuta";

// // console.log(fullname)
// // console.log(address)

// //------for User-----
// // var name = prompt("Enter Name:")
// // var address = prompt("Enter Address:")

// // console.log(name)
// // console.log(address)

// // var x=50;
// // var y=40;
// // var z=43;

// // if(x>y){
// //     console.log("X is greater")
// //  } else if(y>z){
// //     console.log("Y is greater ")
// //  } else  {
// //     console.log("z is greater")
// //  } 

// // for(var x=1;x<=10;x++){
// //     if(x%2==0){
// //             console.log(x)
// //     }
// // }


// // let x = 1; 
// // let sum =0;
// // while (x <= 10) {
// //     sum = sum + x; 
// //     x++;
// // }
// // console.log("sum: ", sum);

// // ----------------DAY2 BASIC JAVASCRIPT--------------------------------
// //FUNCTION
// function csit(){
//     console.log("Second Day")
// }
// csit();

// function add(p,q){
//     console.log(p+q)
// }
// add(12,15);

// function sub(x,y){
//     if(x>y){
//         console.log(x-y)
//     } else {
//         console.log(y-x)
//     }
// }
// sub(5,9);

// function check(x){
//         if(x%2==0){
//             console.log("even")
//         } else {
//             console.log("odd")
//         }      
// }
// check(4);

// let fullname="CMoon Rai";
// document.getElementById("name").innerHTML=fullname;
// let address="Dhankuta";
// document.getElementById("add").innerHTML=address;
// let contact="981111111";
// document.getElementById("phone").innerHTML=contact;

// let comment = "COMMENT";
// document.querySelector(".comment").innerHTML=comment;


function user(name, address, contact, email){
    document.getElementById("name").innerHTML="Hello "+ name
    document.getElementById("address").innerHTML="Address: " + address
    document.getElementById("contact").innerHTML="Contact: " + contact
    document.getElementById("email").innerHTML="Email: " + email
}
user("CMoon Rai", "Dhankuta", "981111111", "cmoon.rai@gmail.com");

function update(){
    alert("Updated Successfully")
}

function edit(){
    alert("Edit Successfully")
}

function deleteUser(){
    alert("Are you sure you want to delete this user?")
}

function addUser(){
    alert("New User Added Successfully")
}
