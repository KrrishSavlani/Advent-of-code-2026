//so waypoint is the repeating string "roygbv...."
//so we need the waypoint bigger than the actual program distance.
//
//the repeatation of the roygbv = length of program
//thats the worst case kind of we can take. 
//
//

const fs = require("fs")
const raw_data = fs.readFileSync('input.txt' , 'utf-8').trim();
const program = raw_data.split("/n")

console.log(program)

//first of all get the size of string , length of that string. 
console.log(program[0].length);


//so now lets create hte waypath
let wayPath = "roygbv"


// we got the maximum waypath
// now we have to count the distance ran by the program
//

//we have to check that where does next string is located.
//
//so can we just take hte sample of roygbv 
//check the first char's distance
//
//obbvb
//
//so first take the roygbv
//so for o start from r we take 1 step 
//now in same string we want to go to the b so it takes us 3 steps from o 

let dist= 0 ; 
let programm = program[0];
let startFrom = 0;

let set = new Set();


for(chr of programm)
{
	let internal_dist = 0;
	startFrom = 0 ;
	if(chr == wayPath[startFrom])
	{
		startFrom++;
		internal_dist++
	}
	for(let i = startFrom ; i<wayPath.length ; i++)
	{
	      if(chr == wayPath[i])
		{
			break;
	  	}
		else
		{
			internal_dist++;
		}
	}

	set.add([chr , internal_dist]);
	console.log(chr  , internal_dist );
	dist +=internal_dist;
	startFrom = 0 ; 
}

console.log(set);
console.log(dist)

const sortedRoutes= new Set([...set].sort((a,b)=> b[1]-a[1]))
console.log(sortedRoutes)
let ans = "";
for([routes , dist] of sortedRoutes)
{
	ans+= routes
}

console.log(ans)
