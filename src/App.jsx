import { useState } from "react";


const App = () => {

  const [title, settitle] = useState("")
  const [detail, SetDetail] = useState("")

  const [task, settask] = useState([])
  

  const submitHandler = (e) => {
  e.preventDefault();

  if (!title.trim() || !detail.trim()) {
    alert("Please fill all fields");
    return;
  }

  settask([...task, { title, detail }]);

  settitle("");
  SetDetail("");
};

 const deleteNote=(idx)=>{
  const copyTask = [...task]
  copyTask.splice(idx,1)
  settask(copyTask)
  
 }

  return (
    <div className='flex h-screen  flex-col lg:flex-row '>


      <div className="left h-full    w-full lg:w-1/2   bg-gray-950   ">
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} action=" " className='p-5 flex flex-col gap-5'>
       <input type="text" placeholder='Enter your task'
       value={title}
       onChange={(e)=>{
        settitle(e.target.value);
        
       }}
       
       className='w-full font-medium  border border-white text-gray-300 outline-none h-13  rounded p-2  ' 
       
      
       
       
       />
      <textarea name="" id="" placeholder='Enter detail about the task' 
      
      value={detail}
      onChange={(e)=>{
        SetDetail(e.target.value)
      }}
      className=' font-medium border border-white text-gray-300 outline-none w-full  rounded p-2 h-30'></textarea>
      <button className='w-full bg-white text-black font-bold h-10 rounded-xl'>submit</button>
        </form>


      </div>
      <div className="right  lg:border-l-2 border-white  lg:w-1/2    bg-neutral-900  p-5 overflow-auto">
      <h1 className='w-full h-10 font-bold text-white text-3xl'>Your Notes</h1>
     <div className="flex gap-5 flex-wrap">
      {task.map(function(elem,  idx){
        return <div key={idx} className=" flex justify-between bg-cover bg-center  flex-col item start relative h-52 w-35 rounded-xl bg-white bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png') ">
        <div className="">
        <h3 className=" p-2 leading-tight text-lg font-serif font-bold">{elem.title}</h3>
        <h3 className=" p-2  leading-tight text-s font-serif font-semibold text-gray-600" >{elem.detail}</h3>
        </div>

        <div className="flex justify-center items-center mb-2" >
          <button onClick={()=>{
            deleteNote(idx)
          }}
           className="bg-red-500 rounded-full p-1 font-bold active:scale-95 cursor-pointer "> Delete note </button>
        </div>



        </div>
      })}

     </div>
      </div>
    </div>
  )
}

export default App
