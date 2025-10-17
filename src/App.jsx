import  { useState } from "react";

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  /*Submit function*/
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    setTitle('');
    setDetails('');
  };

  /*delete fucntion*/
  const deleteNote = (idx) => {
    const copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  };

  return (
    <div className="h-screen bg-black text-white lg:flex">

      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 gap-4 items-start flex-col p-10"
      >

        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="font-medium w-full px-5 py-2 border-2 rounded outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>

        <textarea
          type="text"
          placeholder="Write Details"
          className="font-medium w-full h-32 px-5 py-2 border-2 rounded outline-none"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="font-medium w-full bg-white text-black px-5 py-2 active:bg-gray-600 rounded outline-none">
          Add Notes
        </button>
      </form>

      <div className=" lg:border-l-2 gap-5 p-10 lg:w-1/2">
        <h1 className="text-4xl font-bold">Your Notes</h1>
        <div className="gap-5 mt-6 flex flex-wrap justify-start overflow-auto h-full">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="relative h-52 w-40 rounded-2xl text-black py-5 px-4 bg-cover bg-[url('https://img.freepik.com/premium-psd/png-cute-paper-notes-illustration-transparent-background_53876-574262.jpg')] flex flex-col justify-between"
              >
                <div>
                  <h3
                    className="leading-tight text-xl font-bold truncate"
                    title={elem.title}
                  >
                    {elem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-tight font-medium text-gray-700">
                    {elem.details}
                  </p>
                </div>

                <button
                  onClick={()=>deleteNote(idx)}
                  className="bg-red-500 text-white w-full py-1 text-xs rounded-xl cursor-pointer active:scale-95 mt-2"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
