import React from 'react'

const Contact = () => {
  return (
      <section className='mt-[100px]'>
          <div className="container">
              <div>
                <h2 className='text-center font-bold text-[45px]'>Contact Us</h2>
                <p className='text-center m-auto max-w-[500px] text-[#282938]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
                  <div className='w-[80%]  bg-[#DDDD] rounded-[40px] m-auto mt-[50px]'>
                    
                    <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
                    <form class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-4xl space-y-6">
    
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                            <label class="block text-gray-700 font-semibold mb-2">Name</label>
                            <input type="text" placeholder="Enter your name"
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label class="block text-gray-700 font-semibold mb-2">Email</label>
                            <input type="email" placeholder="Enter your Email"
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        </div>

                
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-gray-700 font-semibold mb-2">Subject</label>
                            <input type="text" placeholder="Provide context"
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label class="block text-gray-700 font-semibold mb-2">Subject</label>
                            <select
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            <option>Select Subject</option>
                            <option>Support</option>
                            <option>Feedback</option>
                            <option>Other</option>
                            </select>
                        </div>
                        </div>

                
                        <div>
                        <label class="block text-gray-700 font-semibold mb-2">Message</label>
                        <textarea rows="4" placeholder="Write your question here"
                            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
                        </div>

                        
                        <div class="flex justify-start">
                        <button type="submit"
                            class="bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg hover:bg-gray-900 transition">
                            Send Message
                        </button>
                        </div>
                    </form>
                    </div>
                  </div>                  
              </div>            
          </div>
    </section>
  )
}

export default Contact