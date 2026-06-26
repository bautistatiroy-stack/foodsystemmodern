function gosend() {
    const url = "https://script.google.com/macros/s/AKfycbwAxAUSh5UIlBiifRbS0hX41tqM57lJuPsvFE18u-0DB2fVIGNnCb-i7xnr2_ne3K8f4w/exec";

    const form = document.getElementById("form");
    const msg = document.getElementById("msg");
    const submitBtn = document.getElementById("submitBtn");

    // USER DATA
    let name = localStorage.getItem("name") || "";
    let address = localStorage.getItem("address") || "";
    let phone = localStorage.getItem("phone") || "";
    let delivery = localStorage.getItem("deliver") || "";

    // CART (FIXED KEY)
    let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;
    let itemsHTML = "";

    // BUILD CART
    cartItems.forEach(item => {
        let subtotal = item.price * item.qty;
        total += subtotal;

        itemsHTML += `
        <div class="item">
            <b>${item.name}</b><br>
            Price: ₱${item.price}<br>
            Qty: ${item.qty}<br>
            Subtotal: ₱${subtotal}
        </div>
    `;
    });

    // DISPLAY
    document.getElementById("n").innerText = name;
    document.getElementById("a").innerText = address;
    document.getElementById("p").innerText = phone;
    document.getElementById("d").innerText = delivery;

    document.getElementById("itemList").innerHTML = itemsHTML;
    document.getElementById("t").innerText = total;

    // HIDDEN INPUTS
    document.getElementById("name").value = name;
    document.getElementById("address").value = address;
    document.getElementById("phone").value = phone;
    document.getElementById("deliver").value = delivery;
    document.getElementById("items").value = JSON.stringify(cartItems);
    document.getElementById("total").value = total;

    // SUBMIT ORDER
    form.addEventListener("submit", async(e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerText = "⏳ Sending...";
        msg.innerText = "Submitting order...";

        try {
            const response = await fetch(url, {
                method: "POST",
                body: new FormData(form)
            });

            const result = await response.text();

            if (response.ok) {
                msg.innerText = "✅ Order Sent Successfully";

                localStorage.removeItem("cart"); // FIXED
            } else {
                msg.innerText = "❌ Failed: " + result;
            }

        } catch (error) {
            msg.innerText = "❌ Network Error";
        }

        submitBtn.disabled = false;
        submitBtn.innerText = "Send Order";
    });
}