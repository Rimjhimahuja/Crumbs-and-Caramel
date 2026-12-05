
const OWNER_WHATSAPP_NUMBER = "918279260664";

const menuItems = [
  {
    id: "cake-biscoff",
    name: "Biscoff Cake",
    category: "cakes",
    price: 500,
    description: "Soft sponge layered with creamy spiced Lotus Biscoff frosting."
  },
  {
    id: "cake-truffle",
    name: "Truffle Cake",
    category: "cakes",
    price: 550,
    description: "Rich chocolate sponge layered with silky dark chocolate ganache."
  },
  {
    id: "cake-red-velvet",
    name: "Red Velvet Cake",
    category: "cakes",
    price: 550,
    description: "Classic crimson velvet sponge paired with smooth cream frosting."
  },
  {
    id: "cake-caramel-crunch",
    name: "Caramel Crunch Cake",
    category: "cakes",
    price: 550,
    description: "Sweet golden caramel cream layered with crunchy praline bits."
  },
  {
    id: "cake-biscoff-truffle",
    name: "Biscoff Truffle Cake",
    category: "cakes",
    price: 600,
    description: "Decadent chocolate truffle blended with caramelized Biscoff."
  },
  {
    id: "cake-caramel-truffle",
    name: "Caramel Truffle Cake",
    category: "cakes",
    price: 600,
    description: "Velvety chocolate truffle finished with homemade caramel drizzle."
  },
  {
    id: "cake-roasted-almond",
    name: "Roasted Almond with Caramel Cake",
    category: "cakes",
    price: 650,
    description: "Toasted crunchy almonds folded into rich caramel cream layers."
  },
  {
    id: "cake-butterscotch",
    name: "Butterscotch Cake",
    category: "cakes",
    price: 450,
    description: "Light vanilla sponge with classic butterscotch cream and crunch."
  },
  {
    id: "cake-chocolate",
    name: "Chocolate Cake",
    category: "cakes",
    price: 480,
    description: "All-time favourite moist chocolate cake with smooth cocoa frosting."
  },
  {
    id: "brownie-box-4",
    name: "Brownies Box (4 pcs)",
    category: "brownies",
    price: 350,
    description: "Box of 4 fudgy brownies (starting from Rs. 350) topped with indulgent spreads."
  },
  {
    id: "cookie-nutella",
    name: "Nutella Stuffed Cookie",
    category: "cookies",
    price: 60,
    description: "Chunky soft-baked cookie filled with a gooey Nutella centre."
  },
  {
    id: "cookie-biscoff-caramel",
    name: "Biscoff Caramel Cookie",
    category: "cookies",
    price: 60,
    description: "Warm cookie loaded with Biscoff spread and sweet caramel notes."
  },
  {
    id: "cookie-n-creme",
    name: "Cookie n Creme Cookie",
    category: "cookies",
    price: 50,
    description: "Creamy white chocolate and crushed chocolate biscuit chunks."
  },
  {
    id: "cookie-double-chocochip",
    name: "Double Chocochip Cookie",
    category: "cookies",
    price: 50,
    description: "Rich cocoa cookie dough packed with melty chocolate chips."
  },
  {
    id: "cookie-triple-choc",
    name: "Triple Chocolate Cookie",
    category: "cookies",
    price: 60,
    description: "Loaded with dark, milk, and white chocolate chunks in every bite."
  },
  {
    id: "tin-brownie",
    name: "Brownie Tin",
    category: "specials",
    price: 180,
    description: "Gifting brownie tin (Rs. 180-200). Flavours: Nutella, Biscoff, Dark Chocolate, Pistachio, Milk Chocolate, Triple Chocolate."
  },
  {
    id: "tin-cookie",
    name: "Cookie Tin",
    category: "specials",
    price: 240,
    description: "Assorted mini cookie tin (Rs. 240-250). Flavours: Nutella, Biscoff, Dark Chocolate, Pistachio, Milk Chocolate, Triple Chocolate."
  }
];

let cart = [];
let activeCategory = "all";

      document.addEventListener("DOMContentLoaded", function () {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  const openCartBtn = document.getElementById("openCartBtn");
  const menuGrid = document.getElementById("menuGrid");
  const menuSearchInput = document.getElementById("menuSearchInput");
  const categoryFilterBar = document.getElementById("categoryFilterBar");
  const noMenuResults = document.getElementById("noMenuResults");
  const sendWhatsappOrderBtn = document.getElementById("sendWhatsappOrderBtn");
  const sendEnquiryBtn = document.getElementById("sendEnquiryBtn");

  themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("night-theme");
    if (document.body.classList.contains("night-theme")) {
      themeToggleBtn.textContent = "Light Mode";
    } else {
      themeToggleBtn.textContent = "Dark Mode";
    }
  });

  mobileMenuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("nav-open");
  });

  mainNav.addEventListener("click", function (event) {
    if (event.target.classList.contains("nav-link")) {
      mainNav.classList.remove("nav-open");
    }
  });

  openCartBtn.addEventListener("click", function () {
    const checkoutSection = document.getElementById("cart-checkout");
    checkoutSection.scrollIntoView();
  });

  function renderMenu() {
    menuGrid.innerHTML = "";
    const searchText = menuSearchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    for (let i = 0; i < menuItems.length; i++) {
      const item = menuItems[i];
      const matchesCategory = (activeCategory === "all") || (item.category === activeCategory);
      const matchesSearch =
        item.name.toLowerCase().indexOf(searchText) !== -1 ||
        item.description.toLowerCase().indexOf(searchText) !== -1 ||
        item.category.toLowerCase().indexOf(searchText) !== -1;

      if (matchesCategory && matchesSearch) {
        visibleCount = visibleCount + 1;

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML =
          '<div class="product-body">' +
            '<span class="product-category-badge">' + item.category.toUpperCase() + '</span>' +
            '<h3 class="product-title">' + item.name + '</h3>' +
            '<p class="product-desc">' + item.description + '</p>' +
            '<div class="product-footer">' +
              '<span class="product-price">₹' + item.price + '</span>' +
              '<button type="button" class="btn btn-small add-to-cart-btn" data-id="' + item.id + '" data-name="' + item.name + '" data-price="' + item.price + '">Add to Cart</button>' +
            '</div>' +
          '</div>';

        menuGrid.append(card);
      }
    }

    if (visibleCount === 0) {
      noMenuResults.classList.remove("hidden");
    } else {
      noMenuResults.classList.add("hidden");
    }
  }

  categoryFilterBar.addEventListener("click", function (event) {
    if (event.target.classList.contains("filter-btn")) {
      const buttons = categoryFilterBar.querySelectorAll(".filter-btn");
      for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active-filter");
      }
      event.target.classList.add("active-filter");
      activeCategory = event.target.getAttribute("data-category");
      renderMenu();
    }
  });

  menuSearchInput.addEventListener("keyup", function () {
    renderMenu();
  });


          function addToCart(itemName, itemPrice) {
    let existingIndex = -1;

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].name === itemName) {
        existingIndex = i;
      }
    }

    if (existingIndex !== -1) {
      cart[existingIndex].quantity = cart[existingIndex].quantity + 1;
    } else {
      cart.push({
        name: itemName,
        price: itemPrice,
        quantity: 1
      });
    }

    updateCartDisplay();
  }

  function updateCartDisplay() {
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const headerCartCount = document.getElementById("headerCartCount");
    const cartTotalItems = document.getElementById("cartTotalItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartGrandTotal = document.getElementById("cartGrandTotal");

    cartItemsContainer.innerHTML = "";
    let totalCount = 0;
    let totalCost = 0;

    if (cart.length === 0) {
      const emptyPara = document.createElement("p");
      emptyPara.className = "empty-cart-text";
      emptyPara.textContent = "Your cart is currently empty. Add treats from the menu above!";
      cartItemsContainer.append(emptyPara);
    } else {
      for (let i = 0; i < cart.length; i++) {
        const entry = cart[i];
        const itemSubtotal = entry.price * entry.quantity;
        totalCount = totalCount + entry.quantity;
        totalCost = totalCost + itemSubtotal;

        const row = document.createElement("div");
        row.className = "cart-item-row";

        row.innerHTML =
          '<div class="cart-item-info">' +
            '<strong>' + entry.name + '</strong>' +
            '<span>₹' + entry.price + ' x ' + entry.quantity + ' = ₹' + itemSubtotal + '</span>' +
          '</div>' +
          '<div class="qty-controls">' +
            '<button type="button" class="qty-btn decrease-btn" data-index="' + i + '">-</button>' +
            '<span>' + entry.quantity + '</span>' +
            '<button type="button" class="qty-btn increase-btn" data-index="' + i + '">+</button>' +
            '<button type="button" class="remove-btn" data-index="' + i + '">Remove</button>' +
          '</div>';

        cartItemsContainer.append(row);
      }
    }

    headerCartCount.textContent = totalCount;
    cartTotalItems.textContent = totalCount;
    cartSubtotal.textContent = totalCost;
    cartGrandTotal.textContent = totalCost;
  }

  document.body.addEventListener("click", function (event) {
    if (event.target.classList.contains("add-to-cart-btn")) {
      const name = event.target.getAttribute("data-name");
      const price = parseInt(event.target.getAttribute("data-price"), 10);
      addToCart(name, price);

      const originalText = event.target.textContent;
      event.target.textContent = "Added!";
      setTimeout(function () {
        event.target.textContent = originalText;
      }, 900);
    }

    if (event.target.classList.contains("increase-btn")) {
      const index = parseInt(event.target.getAttribute("data-index"), 10);
      cart[index].quantity = cart[index].quantity + 1;
      updateCartDisplay();
    }

    if (event.target.classList.contains("decrease-btn")) {
      const index = parseInt(event.target.getAttribute("data-index"), 10);
      if (cart[index].quantity > 1) {
        cart[index].quantity = cart[index].quantity - 1;
      } else {
        cart.splice(index, 1);
      }
      updateCartDisplay();
    }

    if (event.target.classList.contains("remove-btn")) {
      const index = parseInt(event.target.getAttribute("data-index"), 10);
      cart.splice(index, 1);
      updateCartDisplay();
    }
  });

        const todayStr = new Date().toISOString().split("T")[0];
  document.getElementById("orderDate").setAttribute("min", todayStr);
  document.getElementById("enquiryDate").setAttribute("min", todayStr);
        
        
  sendWhatsappOrderBtn.addEventListener("click", function () {
    const custName = document.getElementById("custName").value.trim();
    const custPhone = document.getElementById("custPhone").value.trim();
    const orderDate = document.getElementById("orderDate").value.trim();
    const orderNotes = document.getElementById("orderNotes").value.trim();
    const orderFeedbackMsg = document.getElementById("orderFeedbackMsg");

    const typeRadios = document.getElementsByName("orderType");
    let chosenType = "Pickup";
    for (let i = 0; i < typeRadios.length; i++) {
      if (typeRadios[i].checked) {
        chosenType = typeRadios[i].value;
      }
    }

    if (cart.length === 0) {
      orderFeedbackMsg.textContent = "Please add at least one dessert to your cart first.";
      return;
    }

    if (custName === "" || custPhone === "" || orderDate === "") {
      orderFeedbackMsg.textContent = "Please enter your Name, Contact Number, and Preferred Date.";
      return;
    }

    if (orderDate < todayStr) {
      orderFeedbackMsg.textContent = "Please select today or a future date for your order.";
      return;
    }
    
    orderFeedbackMsg.textContent = "Opening WhatsApp so you can review and send your order...";

    let itemsText = "";
    let grandTotal = 0;

    for (let i = 0; i < cart.length; i++) {
      const lineCost = cart[i].price * cart[i].quantity;
      grandTotal = grandTotal + lineCost;
      itemsText = itemsText + "- " + cart[i].name + " x " + cart[i].quantity + " (Rs. " + lineCost + ")\n";
    }

    const fullMessage =
      "Hello Crumbs & Caramel! I would like to place an order:\n\n" +
      "Name: " + custName + "\n" +
      "Contact Number: " + custPhone + "\n" +
      "Preference: " + chosenType + "\n" +
      "Preferred Date: " + orderDate + "\n" +
      "Special Instructions: " + (orderNotes === "" ? "None" : orderNotes) + "\n\n" +
      "Selected Items:\n" + itemsText + "\n" +
      "Estimated Total: Rs. " + grandTotal + "\n\n" +
      "(Please confirm availability and final order details)";

    const waUrl = "https://wa.me/" + OWNER_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(fullMessage);
    window.open(waUrl, "_blank");
  });

  sendEnquiryBtn.addEventListener("click", function () {
    const enquiryName = document.getElementById("enquiryName").value.trim();
    const enquiryOccasion = document.getElementById("enquiryOccasion").value.trim();
    const enquiryFlavour = document.getElementById("enquiryFlavour").value.trim();
    const enquiryDate = document.getElementById("enquiryDate").value.trim();
    const enquiryFeedbackMsg = document.getElementById("enquiryFeedbackMsg");

    if (enquiryName === "" || enquiryOccasion === "" || enquiryDate === "") {
      enquiryFeedbackMsg.textContent = "Please enter your Name, Occasion, and Event Date.";
      return;
    }

    if (enquiryDate < todayStr) {
  alert("Please select today or a future date for your event.");
  return;
  }
    
    enquiryFeedbackMsg.textContent = "Opening WhatsApp with your custom cake enquiry...";
  
    const enquiryText =
      "Hello Crumbs & Caramel! I have a Custom Cake Enquiry:\n\n" +
      "Name: " + enquiryName + "\n" +
      "Occasion & Theme: " + enquiryOccasion + "\n" +
      "Flavour & Weight: " + (enquiryFlavour === "" ? "Open to suggestions" : enquiryFlavour) + "\n" +
      "Event Date: " + enquiryDate;

    const enquiryUrl = "https://wa.me/" + OWNER_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(enquiryText);
    window.open(enquiryUrl, "_blank");
  });

  renderMenu();
  updateCartDisplay();
});
