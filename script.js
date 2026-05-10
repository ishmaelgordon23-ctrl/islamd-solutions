function showDateTime(){

    let today = new Date();

    document.getElementById("date").innerHTML = today;

    alert("Welcome To Island Tech Solutions");
}

function suggestionForm(){

    alert("Suggestion Sent");

    return true;
}

function registerForm(){

    try{

        let fname = document.getElementById("fname").value;
        let lname = document.getElementById("lname").value;
        let phone = document.getElementById("phone").value;

        if(fname == ""){
            alert("First Name Required");
            return false;
        }

        if(lname == ""){
            alert("Last Name Required");
            return false;
        }

        if(isNaN(phone)){
            alert("Phone number must be numbers");
            return false;
        }

        let customerId = "CUS" + Math.floor(Math.random() * 1000);

        let message =
        "Customer ID: " + customerId +
        "<br>First Name: " + fname +
        "<br>Last Name: " + lname;

        document.getElementById("result").innerHTML = message;

        return false;

    }

    catch(error){

        alert(error);

    }

    finally{

        console.log("Finished");

    }
}

function login(){

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    if(username == "admin" && password == "1234"){

        document.getElementById("services").style.display = "block";

        document.getElementById("message").innerHTML = "Login Successful";

    }

    else{

        document.getElementById("message").innerHTML = "Wrong Username or Password";

    }
}