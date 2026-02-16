let cart = [];

// إضافة عنصر
function addItem(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    updateCart();
}

// تحديث الفاتورة
function updateCart() {

    let cartBody = document.getElementById("cart-body");
    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>${item.quantity}</td>
                <td>${item.price * item.quantity}</td>
                <td><button onclick="removeItem(${index})">❌</button></td>
            </tr>
        `;

        cartBody.innerHTML += row;

        total += item.price * item.quantity;
    });

    document.getElementById("total").textContent = total;
}

// حذف عنصر
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// مسح الفاتورة
function clearCart() {
    cart = [];
    updateCart();
    document.getElementById("change").textContent = 0;
    document.getElementById("paid").value = "";
}

// حساب الباقي
function calculateChange() {

    let total = parseFloat(document.getElementById("total").textContent);
    let paid = parseFloat(document.getElementById("paid").value);

    if (isNaN(paid)) {
        alert("ادخل المبلغ المدفوع");
        return;
    }

    let change = paid - total;

    if (change < 0) {
        document.getElementById("change").textContent = "المبلغ غير كافي";
    } else {
        document.getElementById("change").textContent = change;
    }
}

// طباعة وحفظ البيع
function printInvoice() {

    if (cart.length === 0) {
        alert("لا توجد عناصر في الفاتورة");
        return;
    }

    let total = parseFloat(document.getElementById("total").textContent);

    let sales = JSON.parse(localStorage.getItem("sales")) || [];

    sales.push({
        date: new Date().toLocaleString(),
        total: total
    });

    localStorage.setItem("sales", JSON.stringify(sales));

    window.print();
}

// إضافة منتج جديد
function addNewProduct() {

    let name = document.getElementById("newName").value;
    let price = parseFloat(document.getElementById("newPrice").value);

    if (name === "" || isNaN(price)) {
        alert("ادخل اسم المنتج والسعر");
        return;
    }

    let productsList = document.getElementById("products-list");

    let newButton = document.createElement("button");
    newButton.textContent = name + " - " + price;
    newButton.onclick = function() {
        addItem(name, price);
    };

    productsList.appendChild(newButton);

    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
}
