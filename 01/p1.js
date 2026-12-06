const fs = require('fs')
const raw_data = fs.readFileSync('input.txt', 'utf8').trim();
const digits = raw_data.split('\n').map(Number);



//so what we have to do is that
//we have given the array of numbers
//we have to find the top 3 numbers which are repeating
//its kind of hash map
//go through the numbers and then add that data in the hash map
//with data , freq
//
//fetch out the top 3 frequent data
//multiply all of that 3 frequent data.


const map = new Map();
for (let i = 0; i < digits.length; i++) {
    map.set(digits[i], (map.get(digits[i]) || 0) + 1)
}

console.log(map)

// so suppose that now the hash set is completly ready
// so now what should i do to get the top 3rd
let first_freq = -Infinity;
let second_freq = -Infinity;
let third_freq = -Infinity;

let first_dig ;
let second_dig ;
let third_dig ;
for([digit , freq] of map)
{
    if(freq>first_freq){
        let temp1_freq = first_freq
        let temp2_freq = second_freq
        let temp1_dig = first_dig
        let temp2_dig = second_dig

        second_freq = temp1_freq;
        second_dig = temp1_dig;


        third_freq = temp2_freq;
        third_dig = temp2_dig;

        first_freq = freq
        first_dig  = digit

    }
    else if(freq>second_freq)
    {
        let temp1_freq = second_freq;
        let temp1_dig = second_dig;

        third_freq = temp1_freq;
        third_dig = temp1_dig;

        second_freq = freq;
        second_dig = digit;
    }    else if(freq>second_freq) {
        let temp1_freq = second_freq;
        let temp1_dig = second_dig;

        third_freq = temp1_freq;
        third_dig = temp1_dig;

        second_freq = freq;
        second_dig = digit;
    }

    else if(freq>third_freq)
    {
        third_freq = freq ;
        third_dig = digit ;
    }
    else { continue ;}

}

console.log(first_dig , second_dig , third_dig)

let ans = first_dig * second_dig * third_dig
console.log(ans)

// i need to identify top 3 so how to do that?
// sort and get first 3.
//
