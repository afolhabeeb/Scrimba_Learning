function calculateShippingCost(totalCost){
    if (totalCost <= 10){
        shippingCost = 10;
    }
    else if (totalCost <= 20) {
        shippingCost = 5;
    }
    else {
        shippingCost = 0;
    }

    console.log("The shipping cost is " + shippingCost + " dollars.");
}

calculateShippingCost(45);
calculateShippingCost(15);
calculateShippingCost(5);
