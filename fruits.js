let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];

console.log("Original Fruit Basket:", fruits);

let start = 0;
let end = fruits.length - 1;

while (start < end) {
    // Swap elements
    let temp = fruits[start];
    fruits[start] = fruits[end];
    fruits[end] = temp;

    // Move pointers
    start++;
    end--;
}

console.log("Reversed Fruit Basket:", fruits);