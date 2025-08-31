import React from 'react'
import blog from "../../assets/blog.png"

const Blog = () => {
  return (
      <section className='mt-[100px]'>
          <div className="container">

              <div className='flex flex-col gap-[20px] text-center'>
                <h2 className='text-[30px] font-bold max-w-[500px] m-auto'>A UX Case Study on Creating a Studious Environment for Students</h2>
                <p className=''>Posted on 27th January 2021</p>
                <img src={blog} alt="" className='w-[100%]' />
                <p className='max-w-[500px] m-auto'>Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle. By the same illusion which lifts the horizon of the sea to the level of the spectator on a hillside.</p>
                <strong className='text-[#2405F2]'>Read more</strong>
              </div>
          </div>
    </section>
  )
}

export default Blog