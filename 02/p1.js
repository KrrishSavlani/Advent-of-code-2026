//so waypoint is the repeating string "roygbv...."
//so we need the waypoint bigger than the actual program distance.
//
//the repeatation of the roygbv = length of program
//thats the worst case kind of we can take. 
//
//

const fs = require("fs")
const raw_data = fs.readFileSync('reaaranged.txt' , 'utf-8').trim();
const program = raw_data.split("/n")

console.log(program)

//first of all get the size of string , length of that string. 
console.log(program[0].length);


//so now lets create hte waypath
let wayPath = ""

for (let i = 0 ; i < program[0].length ; i++)
{
	wayPath += "roygbv"
}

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
	
	if(chr == wayPath[startFrom])
	{
		startFrom++;
		internal_dist++
	}
	for(let i = startFrom ; i<wayPath.length ; i++)
	{
	      if(chr == wayPath[i])
		{
			startFrom = i;
		//	internal_dist++;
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
}

console.log(set);
console.log(dist)
