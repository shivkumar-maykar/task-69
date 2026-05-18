import React from 'react'

const Middle_box = () => {
  return (
    <div id='middle_box'>


        <div id="middle_box_upper_div">
            <div><button id='middle_box_upper_btn'>About Horizon</button></div>
            <div id="middle_box_upper_div_h3">
                <h3>At Horizon, we don't just play tennis — we live it. Since 2021,<br></br> our club has been a home for players of all levels, from eager<br></br> beginners to seasoned pros.</h3>
            </div>
        </div>

        <div id="middle_box_middle_div">
            <div id="middle_box_middle_div_left_box" className='middle_box_middle_div_boxes'>
                <h3>Professional hard courts<br></br> with tournament-grade<br></br> lighting & climate control -<br></br> play in perfect conditions,<br></br> in any season.<br></br>Game Mode </h3>
            </div>
            <div id="middle_box_middle_div_middle_box" className='middle_box_middle_div_boxes'>
                <button>Private & Group Lessons</button>
            </div>
            <div id="middle_box_middle_div_right_div" className='middle_box_middle_div_boxes'>
                <h1>100+</h1>
                <h2>Pro Coaches</h2>
                <p>Certified professionals ready to boost your<br></br> game from first serve to tournament level.</p>
            </div>
        </div>

        <div id="middle_box_lower_div">
            <div id='middle_box_lower_div_top_box'>
                <h2>A few more facts about us in numbers</h2>
            </div>
            <div id='middle_box_lower_div_below_box'>
                <div className='middle_text_box'>
                    <h1>12 000+</h1>
                    <p>Hours of play annually</p>
                </div>
                <div className='middle_text_box'>
                    <h1>89%</h1>
                    <p>Player Retention Rate</p>
                </div>
                <div className='middle_text_box'>
                    <h1>1,200+</h1>
                    <p>Active members</p>
                </div>
                <div className='middle_text_box'>
                    <h1>125+</h1>
                    <p>Annual Tournaments</p>
                </div>
            </div>
        </div>


    </div>
    
  )
}

export default Middle_box
