import { useState } from "react";

import CoverLetterForm from "../components/CoverLetterForm";
import AISuggestion from "../components/AISuggestion";
import CoverLetterPreview from "../components/CoverLetterPreview";

export default function CoverLetterEditor(){

const [data,setData] = useState({
name:"",
email:"",
company:"",
position:"",
message:"",
prompt:""
});

return(

<div className="h-screen bg-gray-100 flex flex-col">

{/* Header */}
<div className="bg-white shadow-sm py-4 text-center">

<h1 className="text-3xl font-bold text-gray-800">
AI & Manual Cover Letter Builder
</h1>

</div>

{/* Main Layout */}
<div className="flex flex-1 overflow-hidden">

{/* LEFT SIDE */}
<div className="w-[45%] bg-white border-r p-8 overflow-y-auto">

{/* <h2 className="text-lg font-semibold mb-6 text-gray-700">
Enter Your Details
</h2> */}

<CoverLetterForm data={data} setData={setData} />

<div className="mt-6">
<AISuggestion data={data} setData={setData} />
</div>

</div>

{/* RIGHT SIDE */}
<div className="w-[55%] flex justify-center items-start p-10 overflow-y-auto bg-gray-100">

<div className="w-[700px]">

<CoverLetterPreview data={data} setData={setData} />

</div>

</div>

</div>

</div>

);
}