import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  // console.log(props.users);
  const users = props.users;
  return (
    <div id='right' className='h-full w-2/3 rounded-4xl p-6 flex gap-10 flex-nowrap overflow-x-auto'>
      {users.map(function(user, idx){
        return <RightCard key={idx} id={idx} user={user}/>
      })}
    </div>
  )
}

export default RightContent
