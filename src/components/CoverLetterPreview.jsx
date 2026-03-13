import html2pdf from "html2pdf.js";
import { useState } from "react";

export default function CoverLetterPreview({ data, setData }) {

  const [editMode,setEditMode] = useState(false);

  const downloadPDF = () => {

    const element = document.getElementById("coverLetter");

    const options = {
      margin: 10,
      filename: "cover-letter.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 3 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(options).from(element).save();
  };

  return (

    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">

      <div
        id="coverLetter"
        className="bg-white w-full max-w-3xl min-h-[80vh] p-10 shadow-lg rounded"
      >

        <div className="mb-8">
          <h2 className="text-2xl font-bold">{data.name}</h2>
          <p className="text-gray-600">{data.email}</p>
        </div>

        <p className="mb-6">Dear Hiring Manager,</p>

        <p className="mb-6 leading-7">
          I am writing to express my interest in the{" "}
          <strong>{data.position}</strong> position at{" "}
          <strong>{data.company}</strong>.
        </p>

        {editMode ? (

          <textarea
            value={data.message}
            onChange={(e)=>setData({...data,message:e.target.value})}
            className="w-full border rounded p-3 h-40"
          />

        ) : (

          <p className="mb-6 leading-7 whitespace-pre-line">
            {data.message}
          </p>

        )}

        <div className="mt-12">
          <p>Sincerely,</p>
          <p className="font-semibold mt-2">{data.name}</p>
        </div>

      </div>

      <div className="flex gap-4 mt-6">

        <button
          onClick={()=>setEditMode(!editMode)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editMode ? "Save Changes" : "Edit"}
        </button>

        <button
          onClick={downloadPDF}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Download PDF
        </button>

      </div>

    </div>

  );
}