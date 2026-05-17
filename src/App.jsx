import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Section1 from './Section1'
import Content from './Content'
function App() {
  

  return (
    
      
      
    <>
      <Section1/>
      <div className='main-bar mt-5 mb-5'></div>
      <div className="d-flex flex-wrap gap-0 justify-content-center">
        <div className='col-3'>
          <Content sno="01" title="Critical, Not Just Technical" msg="We go beyond definitions — unpacking power, participation, and systemic failures."/>
      
        </div>
        <div className='col-3'>
          <Content sno="02" title="Global and Local Lens" msg="From AI governance to grassroots movements — understand how global trends impact your everyday life."/>
      
        </div>
        <div className='col-3'>
          <Content sno="03" title="Practical Skills You Can Use" msg="Master tools like data interpretation, ethnography, and policy brief writing to influence real change."/>
      
        </div>
        <div className='col-3'>
          <Content sno="04" title="Learn to Communicate With Impact" msg="From crafting persuasive briefs to writing academic research — develop skills that resonate."/>
      
        </div>
      </div>
    </>
  )
}

export default App
