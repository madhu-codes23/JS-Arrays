
let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];
let target = "🍅";


let fruitOrder = ["🍏", "🍎", "🍅", "🍑", "🥕", "🥭"];


let orderMap = {};

for (let i = 0; i < fruitOrder.length; i++) {
    orderMap[fruitOrder[i]] = i;
}


let sortedFruits = [...fruits].sort(function (a, b) {
    return orderMap[a] - orderMap[b];
});

console.log("Sorted basket:", sortedFruits.join(" "));


let left = 0;
let right = sortedFruits.length - 1;
let foundIndex = -1;

while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (sortedFruits[mid] === target) {
        foundIndex = mid;
        break;
    }
    else if (orderMap[sortedFruits[mid]] < orderMap[target]) {
        left = mid + 1;
    }
    else {
        right = mid - 1;
    }
}


if (foundIndex !== -1) {
    console.log(`✅ ${target} found at index ${foundIndex} in the sorted basket.`);
} else {
    console.log(`❌ ${target} not found. Index: -1`);
}