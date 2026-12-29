
let basket = ["🍏", "🥕", "🍎", "🍅", "🥭", "🍑"];


let vegetableList = ["🥕", "🍅"];


let fruits = [];
let vegetables = [];


for (let i = 0; i < basket.length; i++) {

    let isVegetable = false;

    
    for (let j = 0; j < vegetableList.length; j++) {

        if (basket[i] === vegetableList[j]) {
            isVegetable = true;
            break;
        }
    }

    
    if (isVegetable) {
        vegetables.push(basket[i]);
    } else {
        fruits.push(basket[i]);
    }
}

console.log("Fruits:", fruits.join(" "));
console.log("Vegetables:", vegetables.join(" "));