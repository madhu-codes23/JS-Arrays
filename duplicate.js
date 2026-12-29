

let fruits = ["🍏", "🍎", "🥭", "🍏", "🍅", "🍎"];


let frequency = {};


for (let i = 0; i < fruits.length; i++) {

    let fruit = fruits[i];

    if (frequency[fruit]) {
        frequency[fruit]++;
    } else {
        frequency[fruit] = 1;
    }
}

console.log("Duplicate Fruits:");

for (let fruit in frequency) {

    if (frequency[fruit] > 1) {
        console.log(fruit + " : " + frequency[fruit] + " times");
    }
}