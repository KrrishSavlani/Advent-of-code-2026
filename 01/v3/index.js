const fs = require("fs");
const raw_data = fs.readFileSync(".././input.txt" , "utf-8").trim();
const digits = raw_data.split("\n").map(Number);


function top3(digits)
{
	const map = new Map();
	for(dig of digits)
	{
		map.set(dig , (map.get(dig) || 0 ) + 1 );
	}

	let top_3 = new Map([...map.entries()].sort((a,b) =>  b[1]-a[1]).slice(0,3))

	let ans = 1 ; 
	for([id , freq] of top_3)
	{
		ans *= id;
	}
	return ans ;
}

function least3(digits)
{
	const map = new Map();
        
	for(dig of digits)
        {
                map.set(dig , (map.get(dig) || 0 ) + 1 );
        }

        let least_3 = new Map([...map.entries()].sort((a,b) =>  b[1]-a[1]).slice(-3))

        let ans = 1 ;
        for([id , freq] of least_3)
        {
                ans *= id;
        }
        return ans ;


}

console.log(top3(digits) , least3(digits));
