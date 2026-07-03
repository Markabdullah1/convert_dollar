function convertDollar() {
    var dollar = document.getElementById("dollarInput").value;
    var result = document.getElementById("result");
    if (dollar == "") {
        result.innerHTML = "Please enter a value";
        return false;
    } else if (isNaN(dollar)) {
        result.innerHTML = "Please enter a valid number";
        return false;
    } else if (dollar < 0) {
        result.innerHTML = "Please enter a positive number";
        return false;
    } else if (dollar == 0) {
        result.innerHTML = "Please enter a value greater than zero";
        return false;
    } else {
        result.innerHTML = "Amount in L.E: " + dollar * 49;
        return false;
    }

}