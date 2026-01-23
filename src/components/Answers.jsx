
import React from "react";
import ReactMarkdown from "react-markdown";
// import React from "react";

// const Answers = ({ ans }) => {
//   function getType(text) {
//     if (text.startsWith("```")) return "code";

//     if (text.startsWith("###") || text.includes("###")) return "section";
//     if (text.startsWith("**Pro-tip")) return "protip";
//     if (/^".*"\*?$/.test(text)) return "bullet";
//     if (/^\*\*.*\*\*$/.test(text)) return "bullet";
//     if (/^\(.*\)$/.test(text)) return "note";

//     if (text.length < 70 && !text.startsWith('"') && !text.startsWith("###")) {
//       return "note";
//     }

//     return "text";
//   }

//   function cleanText(text) {
//     if (text.startsWith("```")) {
//       return text.replace(/```[a-zA-Z]*\n?/, "").replace(/```$/, "");
//     }
//     return text
//       .replace(/^###\s*/, "")
//       .replace(/^\*\*|\*\*$/g, "")
//       .replace(/^"|"$/g, "")
//       .replace(/^\(|\)$/g, "")
//       .replace(/\*$/, "")
//       .trim();
//   }

//   const type = getType(ans);
//   const text = cleanText(ans);

//   return (
//     <div className="text-left my-1">
//       {type === "section" && (
//         <h2 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
//           {text}
//         </h2>
//       )}

//       {type === "bullet" && (
//         <li className="ml-6 list-disc text-gray-800 font-medium">{text}</li>
//       )}

//       {type === "text" && (
//         <p className="ml-6 text-gray-700 leading-relaxed">{text}</p>
//       )}

//       {type === "note" && (
//         <p className="ml-6 text-sm text-gray-500 italic">{text}</p>
//       )}

//       {type === "protip" && (
//         <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mt-3 rounded">
//           <p className="text-sm text-blue-800 font-medium">💡 {text}</p>
//         </div>
//       )}

//       {type === "code" && (
//         <pre className="bg-gray-900 text-green-300 text-sm p-4 rounded-lg overflow-x-auto my-3">
//           <code className="whitespace-pre">{text}</code>
//         </pre>
//       )}
//     </div>
//   );
// };

// export default Answers;



const Answers = ({ ans }) => {
  return (
    <div className="prose prose-sm max-w-none text-gray-800">
      <ReactMarkdown>{ans}</ReactMarkdown>
    </div>
  );
};

export default Answers;

