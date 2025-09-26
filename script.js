function tekVeCut(...numbers) {
    let tekler = [];
    let cutler = [];

    for (let num of numbers) {
        if (num % 2 === 0) {
            cutler.push(num);
        } else {
            tekler.push(num);
        }
    }

    return { tekler, cutler };
}


console.log(tekVeCut(14, 20, 35, 40, 57, 60, 100));

function cem4ve5(arr) {
    let sum = 0;
    for (let num of arr) {
        if (num % 4 === 0 && num % 5 === 0) {
            sum += num;
        }
    }
    return sum;
}

let arr = [14, 20, 35, 40, 57, 60, 100];
console.log(cem4ve5(arr)); 




function simvolSayi(cumle, simvol) {
    let say = 0;
    for (let char of cumle) {
        if (char === simvol) {
            say++;
        }
    }
    return say;
}


let cumle = "Salam, necəsən?";
let simvol = "a";
console.log(simvolSayi(cumle, simvol)); 





