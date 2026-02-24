function calculateTip() {

    var bill = document.getElementById("billAmount").value;
    var tipPercent = document.getElementById("tipPercentage").value;

    var tip = bill * tipPercent / 100;
    var total = Number(bill) + Number(tip);

    document.getElementById("tipAmount").innerHTML = tip;
    document.getElementById("totalAmount").innerHTML = total;
}