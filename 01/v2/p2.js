const fs = require("fs");
const raw_data = fs.readFileSync(".././input.txt" , "utf-8").trim();
const digits = raw_data.split("\n").map(Number);


const map = new Map();

for (let dig of digits)
{
	map.set(dig , (map.get(dig)||0)+1);
}

let least_3 = new Map([...map.entries()].sort((a,b) => b[1]-a[1]).slice(-3));
console.log(least_3)
let ans = 1; 
for([id , freq] of least_3)
{
	ans *= id;
}
console.log(ans)


