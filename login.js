function login(){

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    if(username === "Hesam" && password === "HesamShamsi"){

        alert("ورود موفقیت آمیز بود.");

        window.location.href = "Main.html";

    }

    else{

        document.getElementById("error").innerHTML =
        "نام کاربری یا رمز عبور اشتباه است.";

    }

}