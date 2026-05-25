
let bag_items;

let bagItemStr=localStorage.getItem('bag_items');
bag_items=(bagItemStr)?JSON.parse(bagItemStr) : [];


displayItemsOnHomepage(); 
 displayBagIcon();
 
function displayItemsOnHomepage(){

  let itemsContainerElement = document.querySelector ('.items-container');
  /*if (!itemContainerElement) {
    return;
  }*/
 let innerHtml = '';
  items.forEach(item => {
    innerHtml += `
    <div class="item-container">
      <img class="item-image" src="${item.image}" alt="item image">
      <div class="rating">
          ${item.rating.stars} ⭐ | ${(item.rating.count)/1000}K
      </div>
      <div class="company-name">${item.company}</div>
      <div class="item-name">${item.item_name}</div>
      <div class="price">
          <span class="current-price">Rs ${item.current_price}</span>
          <span class="original-price">Rs ${item.original_price}</span>
          <span class="discount">(${item.discount_percentage}% OFF)</span>
      </div>
      <button class="add-bag" onclick="addToBag(${item.id})">Add to Bag</button>
    </div>`
  });
  itemsContainerElement.innerHTML = innerHtml; }

  function addToBag(itemID){
bag_items.push(itemID);
localStorage.setItem('bag_items',JSON.stringify(bag_items));
displayBagIcon();
}


 function displayBagIcon(){
  let countit= document.querySelector(".bag-item-count");
 
 if (bag_items.length > 0) {
   countit.style.visibility = "visible";
  countit.innerText=bag_items.length;
 }
 else{
  countit.style.visibility = "hidden";

 }
}


   