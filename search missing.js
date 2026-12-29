
let fruits = ["🍎", "🍌", "🥭", "🍊", "🍑"];
let target = "🍇";


let found = false;
let position = -1;


for (let i = 0; i < fruits.length; i++) {

    
    if (fruits[i] === target) {
        found = true;
        position = i;
        break;
    }
}

if (found) {
    console.log(`✅ ${target} is available at position ${position}.`);
} else {
    console.log(`❌ ${target} is not available in the fruit basket.`);
}