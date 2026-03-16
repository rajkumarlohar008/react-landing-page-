import React from 'react'
import Section1 from './components/section1/Section1'

const App = () => {

  const users = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=700&auto=format&fit=crop",
      intro: "Working professional who uses mobile banking and digital payments daily.",
      tag: "Satisfied",
      color: "#6C63FF"
    },
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=700&auto=format&fit=crop",
      intro: "Startup founder who depends on online banking and fintech tools to manage business finances.",
      tag: "Entrepreneur",
      color: "#FF7A59"
    },
    {
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=700&auto=format&fit=crop",
      intro: "College student learning how to save money and manage expenses using banking apps.",
      tag: "Student",
      color: "#00A8A8"
    },
    {
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=700&auto=format&fit=crop",
      intro: "Freelancer with irregular income who struggles to access credit and financial planning services.",
      tag: "Freelancer",
      color: "#F6AE2D"
    },
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=700&auto=format&fit=crop",
      intro: "Rural shop owner who has limited exposure to modern banking systems.",
      tag: "SmallBusiness",
      color: "#3A86FF"
    },
    {
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=700&auto=format&fit=crop",
      intro: "Young professional trying to improve credit score and financial literacy.",
      tag: "YoungProfessional",
      color: "#8338EC"
    },
    {
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=700&auto=format&fit=crop",
      intro: "Daily wage worker who mostly depends on cash transactions.",
      tag: "DailyWorker",
      color: "#EF476F"
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Farmer with a bank account but limited knowledge of digital banking tools.",
      tag: "Farmer",
      color: "#06D6A0"
    },
    {
      img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?q=80&w=700&auto=format&fit=crop",
      intro: "Street vendor who occasionally accepts digital payments but prefers cash.",
      tag: "Vendor",
      color: "#FF9F1C"
    },
    {
      img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=700&auto=format&fit=crop",
      intro: "Tech enthusiast exploring new fintech platforms for investments and savings.",
      tag: "TechUser",
      color: "#2EC4B6"
    }
  ];

  return (
    <div>
      <Section1 users={users} />
    </div>
  )
}

export default App
