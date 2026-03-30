import '../../App.css'
import React, { use } from 'react';
import PlayerCard from '../playerCard/PlayerCard';

const Avilabale = ({playerPromes, setAvilabaleBalance, avilabaleBalance, purcPlayers, setPurcPlyers}) => {
    const playerData = use(playerPromes)
    // console.log(playerData);
    return (
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {
                playerData.map( player => <PlayerCard 
                    key={player.id}
                    purcPlayers={purcPlayers} setPurcPlyers={setPurcPlyers}
                    avilabaleBalance={avilabaleBalance} setAvilabaleBalance={setAvilabaleBalance} 
                    player={player}>
                    </PlayerCard> )
            }
 
        </div>
    );
};

export default Avilabale;