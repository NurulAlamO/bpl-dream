import React, { useState } from 'react';
import groupimg from '../../assets/Group.png'
import { toast } from 'react-toastify';
import flag from '../../assets/report-1.png'

const PlayerCard = ({player, setAvilabaleBalance, avilabaleBalance, purcPlayers, setPurcPlyers}) => {
    const [isSelected, setIsSelected] = useState(false)

    //secend system
    //kono dater jodi string akhre thake 
    // const handelSelected=(playerdata)=>{
    //     const playerPiche = playerdata.price.split("USD").join("").split(",").join("")
    //     setIsSelected(true)
    //     setAvilabaleBalance(avilabaleBalance-playerPiche)
    // }
    const handelSelected=(playerdata)=>{
        const playerPiche = playerdata.price
        if(avilabaleBalance<playerPiche){
            toast("Not enough balance!!")
            return
        }

        if(purcPlayers.length===6){
            toast("Alredy 6 player Selected...")
            return
        }

        setIsSelected(true)
        setAvilabaleBalance(avilabaleBalance-playerPiche)
        setPurcPlyers([...purcPlayers, playerdata])
        toast("Player Selected")
    }
    return (
       <div className="card bg-base-100 shadow-2xl p-4">
            <figure>
                <img
                  src={player.player_img}
                  alt="Shoes"
                  className="w-full h-[300px] object-cover"
                  />
            </figure>
            <div className="mt-4">
                <div className='flex'>
                    <img src={groupimg} alt=""/>
                    <h2 className="card-title ml-2">{player.player_name}</h2>
                </div>
                <div className='flex justify-between mt-4 border-b-1 border-gray-200 pb-2'>
                    <div className='flex items-center'>
                        <img className='h-[20px] w-[20px]' src={flag} alt=""/>
                        <span className='ml-2'>{player.country}</span>
                    </div>
                    <button className='btn'>{player.player_role}</button>
                </div>
        
                <div className='flex justify-between font-bold mt-4'>
                    <span>Matches</span>
                    <span>{player.matches}</span>
                </div>
                {/* <div className='flex justify-between font-bold mt-4'>
                    <span>Run</span>
                    <span>{player.runs}</span>
                </div> */}
                {/* <div className='flex justify-between font-bold mt-4'>
                    <span>Strike Rate</span>
                    <span>{player.strike_rate}</span>
                </div> */}
                <div className='flex justify-between font-bold mt-4'>
                    <span>Wicket</span>
                    <span>{player.wickets}</span>
                </div>
                <div className='flex justify-between font-bold mt-4'>
                    <span>Rating</span>
                    <span>{player.rating}</span>
                </div>
                <div className='flex justify-between mt-4'>
                    <span className='font-bold'>{player.batting_style}</span>
                    <span>{player.bowling_style}</span>
                </div>
                {/* <div className='flex justify-between mt-4'>
                    <span className='font-bold'>Highst Run: {player.best_run_innings}</span>
                    <span>Best Bowling: {player.best_bowling_figer}</span>
                </div> */}
            
                <div className="flex justify-between mt-4 items-center">
                    <span className='font-bold'>Price: ${player.price}</span>
                    <button disabled={isSelected} onClick={()=> {
                        //fast sestem
                        // setIsSelected(true)
                        // setAvilabaleBalance(avilabaleBalance-player.price)
                        handelSelected(player)
                    }} className="btn btn-primary">{isSelected===true? "Selected" : "Choese Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;