const fs = require("fs");
const raw_data = fs.readFileSync(".././input.txt" , "utf-8").trim();
const digits = raw_data.split("\n").map(Number);


// got the digits 
//


let map = new Map()

for(let dig of digits)
{
	map.set(dig , (map.get(dig) || 0) + 1);
}

map = new Map([...map.entries()].sort((a,b)=> b[1] - a[1]).slice(0,3))
let ans = 1 ; 
for([id , freq] of map)
{
	ans *= id
}
console.log(ans)

