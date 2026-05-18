import React from 'react'

const Bottom_box = () => {
  return (
    <div id='bottom_box'>


      <div id="bottom_box_upper_div">
        <hr className='line'></hr>
      </div>

      <div id="bottom_box_lower_div">
        <div id="bottom_box_lower_div_left_box" className="bottom_box_lower_div_boxes">
            <button id='bottom_box_lower_div_left_box_top_btn'>Services</button>
            <h2>Explore our full range of coaching,<br></br> training, and tennis experiences. From<br></br> first serve to match point - we've<br></br> got the right program for you.</h2>

            <button id='bottom_box_lower_div_left_box_bottom_btn' >Explore More<i className="ri-arrow-right-up-long-line"></i></button>

        </div>
        <div id="bottom_box_lower_div_middle_box" className="bottom_box_lower_div_boxes">
            <button id="bottom_box_lower_div_middle_box_btn">Training Programs</button>
            <h2>Programs designed for<br></br>all ages and abilities.</h2>
        </div>
        <div id="bottom_box_lower_div_right_box" className="bottom_box_lower_div_boxes">
            <button id="bottom_box_lower_div_right_box_btn">Court Access</button>
            <h2>Step into a space built for<br></br> players — to grow, compete,<br></br> and thrive.</h2>
        </div>
      </div>


    </div>
  )
}

export default Bottom_box
