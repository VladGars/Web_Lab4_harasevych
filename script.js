const product = {
    name: "Бездротові навушники",
    price: 1500
};

const changeProductPrice = (discountAmount) => {
    try {
        if (typeof discountAmount !== "number" || isNaN(discountAmount)) {
            throw new Error("Помилка: Значення знижки повинно бути числом!");
        }

        const newPrice = product.price - discountAmount;

        if (newPrice < 0) {
            throw new Error("Помилка: Ціна не може бути меншою за 0!");
        }

        const updatedProduct = {
            ...product,
            price: newPrice
        };

        document.getElementById("price-value").textContent = updatedProduct.price;
        alert(`Ціну успішно оновлено! Нова вартість: ${updatedProduct.price} ₴`);
    } catch (error) {
        alert(error.message);
        console.error(error.message);
    }
};

document.getElementById("discount-btn").addEventListener("click", () => {
    changeProductPrice(300);
});

document.getElementById("error-btn").addEventListener("click", () => {
    changeProductPrice("триста");
});