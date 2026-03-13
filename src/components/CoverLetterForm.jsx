export default function CoverLetterForm({data,setData}){

return(

<div className="bg-white p-6 rounded-xl shadow space-y-4">

<h2 className="text-xl font-bold">
Enter Details
</h2>

<input
placeholder="Name"
className="border p-2 w-full"
onChange={(e)=>setData({...data,name:e.target.value})}
/>

<input
placeholder="Email"
className="border p-2 w-full"
onChange={(e)=>setData({...data,email:e.target.value})}
/>

<input
placeholder="Company"
className="border p-2 w-full"
onChange={(e)=>setData({...data,company:e.target.value})}
/>

<input
placeholder="Position"
className="border p-2 w-full"
onChange={(e)=>setData({...data,position:e.target.value})}
/>

<textarea
placeholder="Write cover letter"
className="border p-2 w-full h-32"
onChange={(e)=>setData({...data,message:e.target.value})}
/>

</div>

)

}