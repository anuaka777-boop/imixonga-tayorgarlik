
import React, { useState } from 'react'

function App() {

  let [date, setData] = useState([
    {done: false , id: 1 , name: "ali"}
  ])

  return (
    <div>
      <h2>Vazifalar</h2>
      <p>natija</p>
      <div className="">
        <input type="text" />
        <button>Qoshish</button>
      </div>
      <div className="">
        <input type="text" />
        <button>barchasi:</button>
        <button>faol:</button>
        <button>bajarilganlar:</button>
      </div>
      {
        date.map((item) => (
          <div key={item.id}>
            <h2>{item.name}</h2>
            <button>✏️</button>
            <button>🗑️</button>
          </div>
        ))
      }
    </div>
  )
}

export default App




































// import { useState } from "react";

// export default function App() {
//   const [vazifalar, setVazifalar] = useState([
//   ]);

//   const [input, setInput] = useState("");
//   const [qidiruv, setQidiruv] = useState("");
//   const [filter, setFilter] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [editText, setEditText] = useState("");
//   const [xato, setXato] = useState(false);

//   function qoshish() {
//     if (input === "") return setXato(true);
//     setVazifalar([...vazifalar, { id: Date.now(), name: input, done: false }]);
//     setInput("");
//     setXato(false);
//   }

//   function ochrish(id) {
//     setVazifalar(vazifalar.filter((item) => item.id !== id));
//   }

//   function bajarildi(id) {
//     setVazifalar(
//       vazifalar.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
//     );
//   }

//   function saqlash(id) {
//     if (editText === "") return;
//     setVazifalar(
//       vazifalar.map((item) => (item.id === id ? { ...item, name: editText } : item))
//     );
//     setEditId(null);
//   }

//   const natija = vazifalar.filter((item) => {
//     const mos = item.name.toLowerCase().includes(qidiruv.toLowerCase());
//     return filter === "faol" ? !item.done && mos : filter === "bajarilgan" ? item.done && mos : mos;
//   });

//   const bajarilganSoni = vazifalar.filter((item) => item.done).length;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h2 className="text-3xl font-bold">Vazifalarim</h2>
//       <p className="text-sm text-gray-500">
//         {vazifalar.length} tadan {bajarilganSoni} tasi bajarildi
//       </p>

//       <div className="flex gap-2 mt-4">
//         <input
//           value={input}
//           onChange={(e) => {
//             setInput(e.target.value);
//             setXato(false);
//           }}
//           placeholder="Yangi vazifa yozing..."
//           className={`flex-1 border rounded-md px-3 py-2 ${xato ? "border-red-500" : ""}`}
//         />
//         <button onClick={qoshish} className="bg-teal-700 text-white px-4 rounded-md">
//           Qo'shish
//         </button>
//       </div>
//       {xato && <p className="text-xs text-red-500 mt-1">Vazifa nomini kiriting</p>}

//       <div className="flex flex-wrap gap-2 mt-4">
//         <input
//           value={qidiruv}
//           onChange={(e) => setQidiruv(e.target.value)}
//           placeholder="Vazifani qidirish"
//           className="flex-1 border rounded-md px-3 py-1.5"
//         />
//         <button
//           onClick={() => setFilter("all")}
//           className={`px-3 py-1.5 rounded-md ${filter === "all" ? "bg-black text-white" : "bg-gray-100"}`}
//         >
//           Hammasi {vazifalar.length}
//         </button>
//         <button
//           onClick={() => setFilter("faol")}
//           className={`px-3 py-1.5 rounded-md ${filter === "faol" ? "bg-black text-white" : "bg-gray-100"}`}
//         >
//           Faol {vazifalar.length - bajarilganSoni}
//         </button>
//         <button
//           onClick={() => setFilter("bajarilgan")}
//           className={`px-3 py-1.5 rounded-md ${filter === "bajarilgan" ? "bg-black text-white" : "bg-gray-100"}`}
//         >
//           Bajarilgan {bajarilganSoni}
//         </button>
//       </div>

//       {natija.map((item) => (
//         <div
//           key={item.id}
//           className="flex justify-between items-center mt-3 border p-2.5 rounded-xl"
//         >
//           <div className="flex items-center gap-2 flex-1">
//             <input
//               type="checkbox"
//               checked={item.done}
//               onChange={() => bajarildi(item.id)}
//             />
//             {editId === item.id ? (
//               <input
//                 value={editText}
//                 onChange={(e) => setEditText(e.target.value)}
//                 className="border rounded px-2 py-1 flex-1"
//               />
//             ) : (
//               <h2 className={item.done ? "line-through text-gray-400" : ""}>{item.name}</h2>
//             )}
//           </div>

//           <div className="flex gap-2">
//             {editId === item.id ? (
//               <>
//                 <button
//                   onClick={() => saqlash(item.id)}
//                   className="bg-teal-700 text-white px-3 py-1 rounded-lg text-sm"
//                 >
//                   Saqlash
//                 </button>
//                 <button
//                   onClick={() => setEditId(null)}
//                   className="border px-3 py-1 rounded-lg text-sm"
//                 >
//                   Bekor
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={() => {
//                     setEditId(item.id);
//                     setEditText(item.name);
//                   }}
//                   className="bg-green-600 text-white rounded-xl p-2"
//                 >
//                   ✏️
//                 </button>
//                 <button
//                   onClick={() => ochrish(item.id)}
//                   className="bg-red-500 text-white rounded-xl p-2"
//                 >
//                   🗑️
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }