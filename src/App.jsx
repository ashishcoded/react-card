import React from 'react'
import Card from './components/Card'

const App = () => {

  const instagram = [
    {
  name: "yummyperiperifries",
  bio: "arey yaar",
  posts: 252,
  following: 53,
  followers: '12',
  profileImage: "/public/yummy.jpg"
},
  {
  name: "Ruchika Rathore",
  bio: "Trending tunes & lifestyle musings",
  posts: 611,
  following: 398,
  followers: '3.6M',
  profileImage: "/public/ruchika.jpg"
},
{
  name: "Vikanshu Tomar",
  bio: "Where acting meets creativity 🎬 \n Queries: @raghuvarma801",
  posts: 659,
  following: 126,
  followers: '559K',
  profileImage: "/public/vikanshu.jpg"
},
{
  name: "Harshita Bhatia",
  bio: "Saanu ki ? \n Fashion | Beauty | Skincare 🎀",
  posts: 216,
  following: 321,
  followers: '99.6K',
  profileImage: "/public/3.jpg"
},
{
  name: "Kashish Chandel",
  bio: " Fashion | lifestyle🪬 \n Dm for collaboration",
  posts: 97,
  following: 161,
  followers: '127K',
  profileImage: "/public/4.jpg"
},
{
  name: "Ranveer Singh",
  bio: "Not for the faint-hearted 💀",
  posts: 54,
  following: 1630,
  followers: '48.1M',
  profileImage: "/public/5.jpg"
},
{
  name: "Rashmika Mandanna",
  bio: "Kindness before all 🌻🧡✨\n The girl who bottled her diary 💌",
  posts: 909,
  following: 348,
  followers: '51.5M',
  profileImage: "/public/6.jpg"
},
{
  name: "Vijay Deverakonda",
  bio: "Manas ekam, vachas ekam, karmanyekam, mahatmanam.",
  posts: 537,
  following: 0,
  followers: '23.4M',
  profileImage: "/public/7.jpg"
},
{
  name: "Karl Urban",
  bio: "Actor \n    ",
  posts: 458,
  following: 479,
  followers: '5.8M',
  profileImage: "/public/8.jpg"
},
{
  name: "Riya rohilla",
  bio: "Outfits . mood . me \n📍Delhi",
  posts: 96,
  following: 176,
  followers: '51.8K',
  profileImage: "/public/9.jpg"
},
{
  name: "Khushi rai🐾",
  bio: "Lifestyle || Makeup || skincare \n worked with 100+ brands 🎀",
  posts: 54,
  following: 20,
  followers: '34K',
  profileImage: "/public/10.jpg"
},

]


  return (
    <div className='p-[30px] h-[100%] flex flex-wrap justify-center gap-[20px] w-[100wh] bg-[#90e0ef]'>
      {instagram.map(function(elem){
       return <Card user={elem} />
      })}
    </div>
  )
}

export default App
