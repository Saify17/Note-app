import React, { useState, useEffect } from 'react'
import './index.css'
import Card from './components/Card'
const App = () => {


  const [title, settitle] = useState('')
  const [text, setText]=useState('')

  
  const [task, settask] = useState(() => {
  const savedData = localStorage.getItem('notes')
  return savedData ? JSON.parse(savedData) : []
})
// ADD THIS BELOW YOUR STATE DEFINITIONS:
useEffect(() => {
  localStorage.setItem('notes', JSON.stringify(task))
}, [task])

function submitHandler(e){
  e.preventDefault()
console.log("Tite=", title);
console.log("Details=", text);
addTask();
  
  settitle('')
  setText('')
}

function titlechange(e){
  // console.log(e.target.value);
  settitle(e.target.value);
}

function textchange(em){
  // console.log(em.target.value);
  setText(em.target.value);
}

function addTask(){ 
 let copyTask = [...task]
  copyTask.push({title, text});
  settask(copyTask)
  console.log(copyTask);  

}


function deleteTask(indexToDelete) {
  let copyTask = task.filter((_, idx) => idx !== indexToDelete)
  settask(copyTask)
}


  return (
    <div className=' bg-[#C5CEAE]  min-h-screen w-full py-4 px-12 flex flex-col justify-center'>
      <div className='container-half  flex flex-col md:flex-row  md:flex-1/2 gap-4 items-center  '>
      
      <div className=' shrink-0 leftside w-[100%]  md:w-[45%] '>
      <h1 className='text-3xl py-4 flex justify-center font-bold'>Register Your Notes</h1>

<form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col  gap-3 px-8 py-6 rounded-4xl bg-amber-50' >

        <input onChange={(e)=>{titlechange(e)}} value={title} type='text' className='px-4 py-2 border border-3 border-blue-900 rounded-md outline-none' placeholder='Enter Notes heading here '/>


        <textarea onChange={(em)=>{textchange(em)}} value={text} className='px-4 py-1 h-80  border border-3 border-blue-900 rounded-md outline-none' placeholder='Enter Details'></textarea>
        <button className='cursor-pointer transform transition-transform duration-100 active:scale-95 px-4 py-2 bg-blue-950 text-white  rounded-2xl ' >Save Note</button>

        
      </form>

      </div> 
      <div className='rightside  md:w-[45%'>

      <h1 className='text-3xl py-4 flex justify-center font-bold'>Recent Notes</h1>
      <div className='content-start notes-container flex flex-wrap h-[50vh] md:h-[90vh]  overflow-y-auto  '>
        {task.map((e,idx)=>{
         return  <Card key={idx} idx={idx} title={e.title} text={e.text} deleteTask={deleteTask} />
        })}
      </div>

      </div>

      </div>

      
      
    </div>
  )
}

export default App
