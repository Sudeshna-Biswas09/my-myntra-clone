let new_bag_items;

Onload();
function Onload(){
  loadBagItems();
  displayBagItems();
  displayBagIcon();
 displayBagSummary();
}
 function loadBagItems(){
  console.log(bag_items);
new_bag_items = bag_items.map(
  itemId =>{
 for (let i = 0; i < items.length; i++) {
  if (itemId==items[i].id) {
    return items[i];
  }
  
 }

  });
   console.log(new_bag_items);
}


function removeFromBag(ID){
  
 bag_items= bag_items.filter(bagItemId => bagItemId!=ID);
 
  localStorage.setItem('bag_items',JSON.stringify(bag_items));
Onload();
}


function displayBagItems(){
let  Bagged_product=``;
let Bagged_products=document.querySelector('.bag-items-container');

new_bag_items.forEach(element => {

  Bagged_product+=` <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="${element.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${element.company}</div>
              <div class="item-name">${element.item_name}</div>
              <div class="price-container">
                <span class="current-price">${element.current_price}</span>
                <span class="original-price">${element.original_price}</span>
                <span class="discount-percentage">(${element.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${element.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${element.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removeFromBag(${element.id})">X</div>
          </div>
          `
    
  });
  Bagged_products.innerHTML=Bagged_product;
}  





function displayBagSummary(){
 let totalitems=new_bag_items.length;
 let totalPrice=0;
 let discount=0;
 new_bag_items.forEach(element => {
 totalPrice +=element.original_price;
 discount+= element.original_price*element.discount_percentage/100;})

let totalAmount=totalPrice+99-discount; 


let Bag_selector = document.querySelector('.bag-summary');
 totalAmount= Math.floor(totalPrice+99-discount);
 Bag_selector.innerHTML=`
<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalitems}) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalPrice}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs${discount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs 99</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${totalAmount}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
        </div>
`





}


