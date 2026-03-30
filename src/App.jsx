import Navbar from './commponet/NavBar/Navbar'
import './App.css'
import Avilabale from './commponet/Avilabale/Avilabale'
import Selected from './commponet/Selected/Selected'
import { Suspense, useState } from 'react'
import { ToastContainer} from 'react-toastify';


const fetchPlayer =async () =>{
  const res = await fetch("/player.json")
  return res.json();
}

const playerPromes = fetchPlayer()

function App() {
  const [toggle, setToggle] = useState(true)
  const [avilabaleBalance, setAvilabaleBalance] = useState(7000000)
  const [purcPlayers, setPurcPlyers] = useState([])
  const removePlayer =(p)=>{
    // console.log(p)
    const filteerPlayerData=purcPlayers.filter(ply=> ply.id !== p.id)
    setPurcPlyers(filteerPlayerData)
    setAvilabaleBalance(avilabaleBalance+p.price)
  }

  return (
    <>
      <Navbar avilabaleBalance={avilabaleBalance}></Navbar>
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">{
          toggle===true?"Avilabale Players":`Selected Player (${purcPlayers.length}/6)`
          }</h1>
        <div className="font-bold">
          <button onClick={()=> setToggle(true)} className={`py-3 px-4 border-1 border-gray-200
          rounded-l-2xl border-r-0 ${toggle=== true? "bg-[#E7FE29] text-black":" "}`}>Avilabale</button>
          <button onClick={() => setToggle(false)} className={`py-3 px-4  border-1 border-gray-200 
          rounded-r-2xl border-l-0 ${toggle===false? "bg-[#E7FE29] text-black" : " "}`}>Selected <span>({purcPlayers.length})</span></button>
        </div>
      </div>
      {
        toggle===true? <Suspense fallback={
          <div className="flex justify-center items-center h-screen">
            <span className="loading loading-bars loading-xl"></span>
          </div>
        }>
        <Avilabale 
        purcPlayers={purcPlayers} setPurcPlyers={setPurcPlyers}
        avilabaleBalance={avilabaleBalance} setAvilabaleBalance={setAvilabaleBalance} 
        playerPromes={playerPromes}>
        </Avilabale>
      </Suspense> : 
        <Selected removePlayer={removePlayer} purcPlayers={purcPlayers}></Selected>
      }

      <ToastContainer />

    </>
  )
}

export default App
