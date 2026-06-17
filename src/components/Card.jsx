import React from 'react'

const Card = (props) => {
  console.log(props.user.profileImage);
  
  
  return (
    <div className='container flex flex-col h-[420px] w-[300px] bg-[#FFFFFF] rounded-[20px] p-[8px] '>
      <div className="cover bg-red-700 h-[140px] w-[100%] rounded-[20px]">
        <img className='cover-img h-[100%] w-[100%] object-cover rounded-[20px]' src="/cover-img.jpg" alt="" />
      </div>
      <div className="profile-container  ml-[80px] mt-[-40px] h-[120px] w-[120px] rounded-[50%] border-3 border-white p-[4px] bg-[conic-gradient(from_180deg_at_50%_50%,#5865F2_0deg,#833AB4_60deg,#C13584_120deg,#E1306C_180deg,#FD1D1D_240deg,#FCAF45_300deg,#FFDC80_340deg,#5865F2_360deg)] ">
        <div className="pfp bg-amber-400 h-[100%] w-[100%] rounded-[50%] border-3 border-white">
          <img className='pfp-img h-[100%] w-[100%] object-cover rounded-[50%]' src={props.user.profileImage} alt="" />
        </div>
      </div>
      <div className="about p-[8px] flex items-center flex-col">
        <h3 className='text-[20px] font-[600]'>{props.user.name}</h3>
        <p className='text-center h-[50px]  whitespace-pre-line text-[16px]'>{props.user.bio}</p>
      </div>
      <div className="details flex justify-between items-center  bg-[#F4F4F4] p-[7px] rounded-[10px]">

        <div className="post-container flex flex-col items-center">
          <h3 className='text-[18px] font-[600]'>{props.user.posts}</h3>
          <p className='text-center text-[16px]'>Posts</p>
        </div>

        <div className="follower-container flex flex-col items-center">
          <h3 className='text-[18px] font-[600] text-center' >{props.user.followers}</h3>
          <p className='text-center text-[16px]'>Followers</p>
        </div>

        <div className="following-container flex flex-col items-center">
          <h3 className='text-[18px] font-[600] tetx-center'>{props.user.following}</h3>
          <p className='text-center text-[16px]'>Following</p>
        </div>

       
      </div>
       <div className="links  flex text-[18px] justify-center items-center pt-[4px] gap-[30px] ">
          <i class="ri-instagram-line"></i>
          <i class="ri-twitter-x-line"></i>
          <i class="ri-threads-line"></i>
        </div>

    </div>
  )
}

export default Card
