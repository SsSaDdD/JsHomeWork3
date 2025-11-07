let shoppingList = [
    { name: "Молоко", quantity: 1, bought: true },
    { name: "Хліб", quantity: 1, bought: false },
    { name: "Яйця", quantity: 10, bought: false },
    { name: "Сир", quantity: 1, bought: false }
];

function printList(list) {
    console.log("Ваш список покупок");
    const sortedList = list.sort((a, b) => a.bought - b.bought);

    sortedList.forEach(item => {
        const status = item.bought ? "[Куплено]" : "[Не куплено]";
        console.log(`${status} ${item.name} (Кількість: ${item.quantity})`);
    });
    console.log("---------------------------------");
}

function addItem(list, itemName, itemQuantity) {
    if (itemQuantity <= 0) {
        console.log("Помилка: Кількість має бути більше 0.");
        return;
    }

    const normalizedName = itemName.trim().toLowerCase();

    const existingItem = list.find(item => item.name.toLowerCase() === normalizedName);

    if (existingItem) {
        existingItem.quantity += itemQuantity;
        console.log(`Оновлено: ${existingItem.name}, нова кількість: ${existingItem.quantity}`);
    } else {
        list.push({ name: itemName.trim(), quantity: itemQuantity, bought: false });
        console.log(`Додано: ${itemName.trim()} (Кількість: ${itemQuantity})`);
    }
}

function buyItem(list, itemName) {
    const normalizedName = itemName.trim().toLowerCase();

    const itemToBuy = list.find(item => item.name.toLowerCase() === normalizedName);

    if (itemToBuy) {
        if (itemToBuy.bought) {
            console.log(`ℹ"${itemToBuy.name}" вже був куплений.`);
        } else {
            itemToBuy.bought = true;
            console.log(`Куплено: ${itemToBuy.name}`);
        }
    } else {
        console.log(`Товар "${itemName}" не знайдено у списку.`);
    }
}

printList(shoppingList);

console.log("\nДодаємо 'Вода'");
addItem(shoppingList, "Вода", 2);

console.log("\nДодаємо 'Яйця' (ще 5)");
addItem(shoppingList, "Яйця", 5);

console.log("\nДодаємо 'хліб' (ще 1)");
addItem(shoppingList, "хліб", 1);

console.log("\nКупуємо 'Хліб'");
buyItem(shoppingList, "Хліб");

console.log("\nКупуємо 'Сік'");
buyItem(shoppingList, "Сік");

console.log("\nФінальний список");
printList(shoppingList);