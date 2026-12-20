// Storage key for saving the visitor's pre-order list in localStorage
const STORAGE_KEY = "northStarSavedItems";

// Array 1: North Star Bakery menu items 
const bakeryProducts = [
  {
    id: "signature-sourdough",
    name: "North Star Signature Country Sourdough",
    category: "breads",
    categoryLabel: "Artisan Bread",
    price: "$7.50",
    description: "Naturally leavened blend of organic white and stone-milled whole wheat flours."
  },
  {
    id: "seeded-nordic-rye",
    name: "Seeded Nordic Rye",
    category: "breads",
    categoryLabel: "Artisan Bread",
    price: "$8.50",
    description: "Hearty dark rye loaf packed with toasted sunflower, flax, and caraway seeds."
  },
  {
    id: "rosemary-focaccia",
    name: "Rosemary Sea Salt Focaccia",
    category: "breads",
    categoryLabel: "Artisan Bread",
    price: "$6.50",
    description: "Extra-virgin olive oil flatbread topped with fresh rosemary and flaky sea salt."
  },
  {
    id: "cinnamon-raisin-walnut",
    name: "Cinnamon Raisin Walnut Loaf",
    category: "breads",
    categoryLabel: "Artisan Bread",
    price: "$9.50",
    description: "Soft breakfast loaf swirled with Ceylon cinnamon, sweet raisins, and toasted walnuts."
  },
  {
    id: "butter-croissant",
    name: "Classic Butter Croissant",
    category: "pastries",
    categoryLabel: "Morning Pastry",
    price: "$4.25",
    description: "Crisp, honeycomb-layered French-style pastry made with cultured butter."
  },
  {
    id: "chocolate-chunk-cookie",
    name: "Brown-Butter Chocolate Chunk Cookie",
    category: "pastries",
    categoryLabel: "Morning Pastry",
    price: "$3.50",
    description: "Chewy bakery-style cookie baked with dark chocolate chunks and flaky sea salt."
  },
  {
    id: "cardamom-bun",
    name: "Swedish Cardamom Bun",
    category: "pastries",
    categoryLabel: "Morning Pastry",
    price: "$4.50",
    description: "Hand-twisted sweet yeast bun brushed with vanilla bean syrup and freshly ground cardamom."
  },
  {
    id: "berry-danish",
    name: "Seasonal Berry Danish",
    category: "pastries",
    categoryLabel: "Morning Pastry",
    price: "$5.50",
    description: "Crisp puff pastry filled with vanilla pastry cream and local berries."
  },
  {
    id: "lemon-berry-tart",
    name: "Lemon Berry Shortbread Tart",
    category: "cakes",
    categoryLabel: "Cake / Tart",
    price: "$36.00 whole / $6.50 slice",
    description: "Crisp almond shortbread crust filled with bright lemon curd and fresh berries."
  },
  {
    id: "chocolate-espresso-cake",
    name: "Dark Chocolate Espresso Cake",
    category: "cakes",
    categoryLabel: "Cake / Tart",
    price: "$48.00 whole / $7.50 slice",
    description: "Three layers of rich cocoa sponge finished with whipped espresso buttercream."
  },
  {
    id: "honey-lavender-cake",
    name: "Honey Lavender Olive Oil Cake",
    category: "cakes",
    categoryLabel: "Cake / Tart",
    price: "$42.00 whole / $6.75 slice",
    description: "Moist citrus-scented cake glazed with local wildflower honey."
  }
];

// Array 2: Tracks product IDs saved by the visitor
let savedItems = loadSavedItems();
let currentCategory = "all";

// Object: Custom validation feedback messages for contact.html
const validationMessages = {
  nameRequired: "Please enter your full name.",
  emailRequired: "Please enter your email address.",
  invalidEmail: "Please enter a valid email address (for example, name@example.com).",
  dateRequired: "Please choose a preferred pickup date.",
  dateInPast: "Please choose today or a future date for pickup.",
  requestRequired: "Please select a request type from the menu.",
  detailsRequired: "Please enter your item details or message.",
  detailsTooShort: "Please enter at least 10 characters so we have enough details."
};

// Load saved items from localStorage
function loadSavedItems() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return [];
  }

  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (error) {
    return [];
  }
}

// Save the current savedItems array to localStorage
function saveItemsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
}

// Look up a product object using its id
function findProductById(productId) {
  for (let i = 0; i < bakeryProducts.length; i++) {
    if (bakeryProducts[i].id === productId) {
      return bakeryProducts[i];
    }
  }
  return null;
}

// Display menu cards on products.html based on selected category
function displayProducts(selectedCategory) {
  const productList = document.getElementById("product-list");
  if (!productList) {
    return;
  }

  currentCategory = selectedCategory;
  productList.textContent = "";

  for (let i = 0; i < bakeryProducts.length; i++) {
    const product = bakeryProducts[i];

    if (selectedCategory !== "all" && product.category !== selectedCategory) {
      continue;
    }

    const card = document.createElement("article");
    card.className = "js-product-card";

    const badge = document.createElement("p");
    badge.className = "js-product-category";
    badge.textContent = product.categoryLabel;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "js-product-price";
    price.textContent = product.price;

    const desc = document.createElement("p");
    desc.textContent = product.description;

    const isSaved = savedItems.indexOf(product.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = isSaved ? "save-btn is-saved" : "save-btn";
    button.textContent = isSaved ? "Saved (Remove)" : "Save for Pre-Order";

    button.addEventListener("click", function () {
      toggleSavedItem(product.id);
    });

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(desc);
    card.appendChild(button);
    productList.appendChild(card);
  }
}

// Add or remove an item from savedItems, save it, and update the page
function toggleSavedItem(productId) {
  const existingIndex = savedItems.indexOf(productId);

  if (existingIndex === -1) {
    savedItems.push(productId);
  } else {
    savedItems.splice(existingIndex, 1);
  }

  saveItemsToStorage();
  displayProducts(currentCategory);
  updateSavedList();
}

// Update the saved pre-order list box on products.html
function updateSavedList() {
  const savedListEl = document.getElementById("saved-items-list");
  const countEl = document.getElementById("saved-count");
  const clearBtn = document.getElementById("clear-saved-btn");

  if (!savedListEl || !countEl) {
    return;
  }

  savedListEl.textContent = "";
  countEl.textContent = savedItems.length;

  if (savedItems.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No items saved yet. Click Save for Pre-Order on any item below.";
    savedListEl.appendChild(emptyItem);
    if (clearBtn) {
      clearBtn.hidden = true;
    }
    return;
  }

  for (let i = 0; i < savedItems.length; i++) {
    const product = findProductById(savedItems[i]);
    if (product) {
      const li = document.createElement("li");
      li.textContent = product.name + " (" + product.price + ")";
      savedListEl.appendChild(li);
    }
  }

  if (clearBtn) {
    clearBtn.hidden = false;
  }
}

// Set up category filter buttons and Clear Saved List button
function setupProductControls() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < filterButtons.length; i++) {
    const btn = filterButtons[i];
    btn.addEventListener("click", function () {
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
        filterButtons[j].setAttribute("aria-pressed", "false");
      }
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      displayProducts(btn.getAttribute("data-category"));
    });
  }

  const clearBtn = document.getElementById("clear-saved-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      savedItems = [];
      saveItemsToStorage();
      displayProducts(currentCategory);
      updateSavedList();
    });
  }
}

// Pre-fill saved items on contact.html so selections carry across pages
function prefillContactForm() {
  const detailsInput = document.getElementById("item-details");
  const requestTypeSelect = document.getElementById("request-type");
  const reminderBox = document.getElementById("saved-reminder");

  if (!detailsInput) {
    return;
  }

  const savedNames = [];
  for (let i = 0; i < savedItems.length; i++) {
    const product = findProductById(savedItems[i]);
    if (product) {
      savedNames.push(product.name);
    }
  }

  if (savedNames.length > 0) {
    if (reminderBox) {
      reminderBox.textContent = "Saved from Products page: " + savedNames.join(", ");
      reminderBox.hidden = false;
    }

    if (requestTypeSelect && requestTypeSelect.value === "") {
      requestTypeSelect.value = "pre-order";
    }

    if (detailsInput.value.trim() === "") {
      detailsInput.value = "Hi! I would like to pre-order: " + savedNames.join(", ") + ".";
    }
  }
}

// Get today's date in YYYY-MM-DD format using local time
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Simple beginner-friendly email format check
function isValidEmail(email) {
  const atIndex = email.indexOf("@");
  const dotIndex = email.lastIndexOf(".");
  const hasNoSpaces = email.indexOf(" ") === -1;

  return (
    hasNoSpaces &&
    atIndex > 0 &&
    dotIndex > atIndex + 1 &&
    dotIndex < email.length - 1
  );
}

// Helpers to show and clear validation errors next to a field
function showError(inputEl, errorEl, message) {
  inputEl.classList.add("input-error");
  errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove("input-error");
  errorEl.textContent = "";
}

// Validate the contact and pre-order form on submit
function validateContactForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const dateInput = document.getElementById("pickup-date");
  const requestInput = document.getElementById("request-type");
  const detailsInput = document.getElementById("item-details");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const dateError = document.getElementById("date-error");
  const requestError = document.getElementById("request-error");
  const detailsError = document.getElementById("details-error");
  const successBox = document.getElementById("form-success");

  let isValid = true;
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const dateValue = dateInput.value.trim();
  const requestValue = requestInput.value;
  const detailsValue = detailsInput.value.trim();

  // Check 1: Full Name (required)
  if (nameValue === "") {
    showError(nameInput, nameError, validationMessages.nameRequired);
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Check 2: Email Address (required + basic format check)
  if (emailValue === "") {
    showError(emailInput, emailError, validationMessages.emailRequired);
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    showError(emailInput, emailError, validationMessages.invalidEmail);
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Check 3: Preferred Pickup Date (required + cannot be in the past)
  if (dateValue === "") {
    showError(dateInput, dateError, validationMessages.dateRequired);
    isValid = false;
  } else if (dateValue < getTodayDateString()) {
    showError(dateInput, dateError, validationMessages.dateInPast);
    isValid = false;
  } else {
    clearError(dateInput, dateError);
  }

  // Check 4: Request Type (required dropdown selection)
  if (requestValue === "") {
    showError(requestInput, requestError, validationMessages.requestRequired);
    isValid = false;
  } else {
    clearError(requestInput, requestError);
  }

  // Check 5: Item Details or Message (required + at least 10 characters)
  if (detailsValue === "") {
    showError(detailsInput, detailsError, validationMessages.detailsRequired);
    isValid = false;
  } else if (detailsValue.length < 10) {
    showError(detailsInput, detailsError, validationMessages.detailsTooShort);
    isValid = false;
  } else {
    clearError(detailsInput, detailsError);
  }

  if (successBox) {
    if (isValid) {
      successBox.textContent = "Thank you, " + nameValue + "! Your request passed validation and is ready to submit.";
      successBox.hidden = false;
      event.target.reset();
    } else {
      successBox.textContent = "";
      successBox.hidden = true;
    }
  }
}

// Run page setup after the HTML finishes loading
document.addEventListener("DOMContentLoaded", function () {
  displayProducts("all");
  updateSavedList();
  setupProductControls();
  prefillContactForm();

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", validateContactForm);
  }
});
