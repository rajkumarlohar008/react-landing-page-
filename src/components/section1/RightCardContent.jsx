import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='w-full h-full absolute top-0 left-0 p-8 flex flex-col justify-between'>
      
      <h2 className='bg-white font-bold text-xl w-12 h-12 flex items-center justify-center rounded-full'>
        {props.id + 1}
      </h2>

      <div>
        <p className='text-shadow-2xs text-lg leading-relaxed text-white mb-14'>
          {props.user.intro}
        </p>

        <div className='flex justify-between items-center'>
          
          <button
            style={{ backgroundColor: props.user.color }}
            className='text-white rounded-full px-5 py-2 font-medium'
          >
            {props.user.tag}
          </button>

          <button>
            <i
              style={{ backgroundColor: props.user.color }}
              className="ri-arrow-right-line text-white rounded-full px-3 py-2 font-medium"
            ></i>
          </button>

        </div>
      </div>

    </div>
  )
}

export default RightCardContent