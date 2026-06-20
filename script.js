let orders = [];

const prices = {
    Followers: 50,
    Views: 0.1,
    Likes: 10,
    Comments: 40,
    Saves: 20
};


function calculatePrice(service, quantity){

    let pricePer1000 = prices[service];

    return (quantity / 1000) * pricePer1000;
}


document.getElementById("quantity").addEventListener("change", updateTotal);
document.getElementById("service").addEventListener("change", updateTotal);


function updateTotal(){

    let service = document.getElementById("service").value;
    let quantity = document.getElementById("quantity").value;

    let total = calculatePrice(service, quantity);

    document.getElementById("total").innerHTML = total;
}



function addOrder(){

    let service = document.getElementById("service").value;
    let link = document.getElementById("link").value;
    let quantity = document.getElementById("quantity").value;

    let price = calculatePrice(service, quantity);


    orders.push({
        service:service,
        link:link,
        quantity:quantity,
        price:price
    });


    displayOrders();

}



function displayOrders(){

    let box = document.getElementById("orders");

    box.innerHTML="";


    let total = 0;


    orders.forEach((item,index)=>{

        total += item.price;


        box.innerHTML += `
        <div class="order">
        Service: ${item.service}<br>
        Link: ${item.link}<br>
        Quantity: ${item.quantity}<br>
        Rate: ₹${item.price}
        </div>
        `;

    });


    document.getElementById("total").innerHTML = total;

}




function sendOrder(){

    let message="Instagram Order%0A%0A";


    orders.forEach(item=>{

        message += 
        `Service: ${item.service}%0A
Link: ${item.link}%0A
Quantity: ${item.quantity}%0A
Rate: ₹${item.price}%0A%0A`;

    });


    let total = document.getElementById("total").innerHTML;


    message += `Total: ₹${total}`;


    window.open(
    "https://wa.me/918289871224?text="+message
    );

}