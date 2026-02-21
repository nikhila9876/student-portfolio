import Sidebar from "../components/Sidebar";

import { useContext } from "react";

import { ProjectContext }
from "../context/ProjectContext";

import {

PieChart,
Pie,
Cell

} from "recharts";


function Dashboard(){

const {projects} =
useContext(ProjectContext);


const completed =
projects.filter(p=>
p.status==="Completed").length;


const progress =
projects.filter(p=>
p.status==="In Progress").length;


const data=[

{ name:"Completed", value:completed},

{ name:"Progress", value:progress}

];


const COLORS=[
"#22c55e",
"#eab308"
];


return(

<div className="bg-gray-950 min-h-screen text-white">

<Sidebar/>

<div className="ml-64 p-10">


<h1 className="text-3xl mb-6">

Dashboard

</h1>


<PieChart width={400}
height={400}>

<Pie

data={data}

cx={200}

cy={200}

outerRadius={120}

dataKey="value"

>

{data.map((entry,index)=>(

<Cell

key={index}

fill={COLORS[index]}

/>

))}

</Pie>

</PieChart>


</div>

</div>

);

}

export default Dashboard;