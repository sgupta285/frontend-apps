const ITEMS = ["apple", "bagel", "coconut", "donut", "egg"]

const SALES_TAX = {
	AL:	0.040,
	AK:	0.000,
	AZ:	0.056,
	AR:	0.065,
	CA:	0.073,
	CO:	0.029,
	CT:	0.064,
	DE:	0.000,
	DC:	0.060,
	FL:	0.060,
	GA:	0.040,
	HI:	0.040,
	ID:	0.060,
	IL:	0.063,
	IN:	0.070,
	IA:	0.060,
	KS:	0.065,
	KY:	0.060,
	LA:	0.045,
	ME:	0.055,
	MD:	0.060,
	MA:	0.063,
	MI:	0.060,
	MN:	0.069,
	MS:	0.070,
	MO:	0.042,
	MT:	0.000,
	NE:	0.055,
	NV:	0.069,
	NH:	0.000,
	NJ:	0.066,
	NM:	0.051,
	NY:	0.040,
	NC:	0.048,
	ND:	0.050,
	OH:	0.058,
	OK:	0.045,
	OR:	0.000,
	PA:	0.060,
	RI:	0.070,
	SC:	0.060,
	SD:	0.045,
	TN:	0.070,
	TX:	0.063,
	UT:	0.061,
	VT:	0.060,
	VA:	0.053,
	WA:	0.065,
	WV:	0.060,
	WI:	0.050,
	WY:	0.040,
}

function roundMoney(num) {
	return Math.round(num * 100) / 100;
}

function calculateSubtotal() {
    let subtotal = 0.00; // start with a subtotal of 0
    for (let i = 0; i < ITEMS.length; i++) { // loop through all items
        const quantity = parseInt(document.getElementById(ITEMS[i] + "-quantity").value); // Get quantity from input
        const price = parseFloat(document.getElementById(ITEMS[i] + "-price").innerText); // Get price from the item's price element
        subtotal += quantity * price; // add the total cost of this item to subtotal
    }
    return roundMoney(subtotal); // round it to two decimal places before returning
}


function calculateSalesTax() {
    const state = document.getElementById("state-tax").value; // get the selected state 
    const taxRate = getSalesTaxRateForState(state); // get the corresponding sales tax 
    return roundMoney(calculateSubtotal() * taxRate); // calculate tax 
}


function getSalesTaxRateForState(state) {
    if (SALES_TAX[state]) { // check if the state exists in the sales tax
        return SALES_TAX[state]; // return the tax rate for the state
    } else {
        return 0.00; 
    }
}

document.getElementById("btn-what-is-my-sales-tax").addEventListener("click", () => {
	const state = document.getElementById("state-tax").value;
	alert("The sales tax rate for " + state + " is " + (getSalesTaxRateForState(state) * 100).toFixed(2) + "%");
})

document.getElementById("btn-subtotal").addEventListener("click", () => {
	alert("Your subtotal is: $" + calculateSubtotal().toFixed(2));
});

document.getElementById("btn-sales-tax").addEventListener("click", () => {
	alert("Your sales tax is: $" + calculateSalesTax().toFixed(2));
});

document.getElementById("btn-checkout").addEventListener("click", () => {
    alert("Your total bill is: $" + roundMoney(calculateSubtotal() + calculateSalesTax()).toFixed(2)); // calculate subtotal plus tax
});

// TODO Add an event listener to btn-checkout
