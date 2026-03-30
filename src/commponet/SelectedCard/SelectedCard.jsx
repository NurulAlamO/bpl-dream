import React from 'react';
import deleteImg from '../../assets/Frame.png'

const SelectedCard = ({player, removePlayer}) => {
    // console.log(player)
    const removeHandel= ()=>{
        removePlayer(player)
    }
    return (
        <div className='mt-5 border-2 border-gray-300 rounded-2xl
            flex justify-between items-center p-4
        '>
            <div className='flex items-center'>
                <img 
                 className='w-[50px] h-[50px] rounded-2xl'
                 src={player.player_img} alt=""/>
                <div className='ml-2'>
                    <h1>{player.player_name}</h1>
                    <p className='mt-1'>{player.player_role}</p>
                </div>
            </div>
            <div onClick={removeHandel}>
                <img src={deleteImg} alt="" />
            </div>
        </div>
    );
};

export default SelectedCard;