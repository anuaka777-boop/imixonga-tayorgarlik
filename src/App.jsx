
import React, { useState } from 'react'

function App() {

  let [data, setData] = useState([
    {done: false , id: 1 , name: "ali"}
  ])
let [input, setInput] = useState("")
let [modal,setModal] = useState(false)
let [ozgartrish, setOzgarteish] = useState(null)
let [newInput, setNewInput] = useState("")
let [didiruv, setQidiruv] = useState("")

function qoshish() {
  if (input === "") {
    alert("malumot krting")
  }else{
    setData(
     [...data, {done: false, id: Date.now(), name: input}] 
    )
  }
  setInput("")
}
function delet(id) {
  setData(
    data.filter((item) => item.id !== id )
  )
}
function bajarildi(id) {
  setData(
    data.map((item) => (item.id === id ? {...item , done: !item.done} : item ))
  )
}
function edit(item) {
  setModal(true)
  setOzgarteish(item.id)
setNewInput(item.name)
}
function saqlsh() {
  setData(
    data.map((item) => {
      if (item.id === ozgartrish) {
        return {...item, name: newInput}
      }else{
        return item
      }
    })
  )
  setModal(false)
}
function qaytish() {
setModal(false)
}
const bajarilganlarSoni = data.filter((item) => item.done).length
const barchasi = data.filter((item) => item.name).length
const faolar = barchasi - bajarilganlarSoni


  return (
    <div>
      <div className="container">

      
      <h2 className='text-5xl'>Vazifalar</h2>
      <p className='text-2xl mt-[20px]'>{barchasi} tagar {bajarilganlarSoni} tasi bajarildi </p>
      <div className="flex justify-between mt-[20px]">
        <input value={input} onChange={(e) => setInput(e.target.value)} className='w-[670px] px-[10px] py-[10px] text-xl rounded-xl' type="text" />
        <button onClick={() => qoshish()} className='py-[10px] px-[15px] border-2 rounded-xl bg-blue-600 text-white'>Qoshish</button>
      </div>
      <div className="mt-[20px]">
        <input className='w-[450px] px-[10px] py-[10px] text-xl rounded-xl' type="text" />
        <button className='py-[10px] px-[15px] border-2 rounded-xl bg-blue-600 text-white'>barchasi:{barchasi}</button>
        <button className='py-[10px] px-[15px] border-2 rounded-xl bg-blue-600 text-white'>faol: {faolar}</button>
        <button className='py-[10px] px-[15px] border-2 rounded-xl bg-blue-600 text-white'>bajarilganlar:{bajarilganlarSoni}</button>
      </div>
      {
        data.map((item) => (
          
          <div className="flex gap-[10px] ">
          { modal ? 
            <div>
              <div className="flex justify-between w-[750px] border-[1px] p-[5px] rounded-xl mt-[15px]">
            <input value={newInput} onChange={(e) => setNewInput(e.target.value)} className='w-[300px] rounded-xl p-[5px]' type="text" />
            <div className="flex items-center gap-[10px]">
            <button onClick={() => saqlsh()} className='py-[10px] px-[15px] border-2 rounded-xl bg-green-500 text-white'>saqlash</button>
            <button onClick={() => qaytish()} className='py-[10px] px-[15px] border-2 rounded-xl bg-gray-700 text-white'>back</button>
            </div>
              </div>
            </div> 
            :
            <div>
            <div className='flex justify-between w-[750px] border-[1px] p-[15px] rounded-xl mt-[15px]' key={item.id}>
            <div className="flex items-center gap-[10px]">
            <input  checked={item.done} onChange={() => bajarildi(item.id)} type="checkbox" />
            <h2 className={item.done ? "line-through text-gray-500" : ""}>{item.name }</h2>
            </div>
            <div className="">
             <button onClick={() => edit(item)}>✏️</button>
             <button onClick={() => delet(item.id)}>🗑️</button>
            </div>
            </div>
            </div>
           }
           </div>
        ))
      }
      </div>
    </div>
  )
}

export default App
