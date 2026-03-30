import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';
const Selected = ({purcPlayers, removePlayer}) => {
    // console.log(purcPlayers)
    return (
       <div className='max-w-[1200px] mx-auto'>
            
            {
                purcPlayers.map(player=><SelectedCard
                    key={player.id}
                    removePlayer={removePlayer}
                    player={player}></SelectedCard>)
            }
       </div>
    );
};

export default Selected;