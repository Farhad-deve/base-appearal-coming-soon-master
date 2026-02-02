import { useState } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)

  const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!regexEmail.test(email)) {
      setError(true)
    } else {
      setError(false)
      setEmail('')
    }
  }

  const handleChange = (e) => {
    setEmail(e.target.value)

    if (error === true) {
      setError(false)
    }
  }

  return (
    <>
      <div className='min-h-[100vh] bg-gradient-to-b from-[#ffffff] to-[#fff5f5]'>
        <header className='py-[clamp(1.5rem,3vw,3rem)] px-[clamp(1.5rem,6vw,7rem)] md:absolute'>
          <a href="#">
            <img src="assets/images/logo.svg" alt="Logo" />
          </a>
        </header>

        <main className='flex flex-col gap-[2rem]
        md:flex-row-reverse md:items-center md:justify-between
        '>
          <section className=''>
            <picture>
              <source media='(min-width: 768px)' srcSet='assets/images/hero-desktop.jpg' />

              <img src="assets/images/hero-mobile.jpg" alt="Hero Image" className='w-[100%] md:h-[100vh]' />
            </picture>
          </section>

          <section className='px-[clamp(1.5rem,6vw,7rem)] flex flex-col gap-[2rem] md:w-[70%] lg:w-[50%]'>
            <div className='text-center font-josefin flex flex-col gap-[1rem] md:text-left'>
              <h1 className='text-[#413a3a] text-[clamp(2rem,4vw,3.5rem)] tracking-[0.5rem] font-[600] leading-[1.1]'>
                <span className='text-[#ce9797] font-[300]'>WE'RE </span><br className='hidden md:block' />
                COMING <br className='hidden md:block' />
                SOON
              </h1>
              <p className='text-[#ce9797] text-[clamp(1rem,1.5vw,1.1rem)]'>
                Hello fellow shoppers! We're currently building
                our new<br className='hidden lg:block' /> fashion store. Add your email below to
                stay up-to-date with <br className='hidden lg:block' /> announcements and our
                launch deals.
              </p>
            </div>

            <div>
              <form className='w-[max-content] relative' onSubmit={handleSubmit}>
                <div className={'border-[2px] flex rounded-[25px] flex justify-between transition-all duration-300 ease' + (error ? ' border-[#f96262]' : ' border-[#ce9797]')}>
                  <img src="assets/images/icon-error.svg" alt="" className={'absolute top-[50%] right-[25%] md:right-[30%] -translate-y-[50%] pointer-events-none transition-all duration-300 opacity-[0]' + (error ? ' opacity-[1]' : '')} />
                  <input type="email" placeholder='Email Address' onChange={handleChange} value={email} className='outline-none pl-[1.5rem] w-[60%] lg:pr-[0.5rem] py-[0.7rem]' />
                  <p className={'absolute bottom-[-1.5rem] left-[1.5rem] text-[#f96262] font-[600] text-[0.9rem] opacity-[0] transition-all duration-300 ease -translate-y-[0.5rem]' + (error ? ' opacity-[1] translate-y-[0]' : '')}>Please provide a valid email</p>
                  <button type='submit' className='bg-gradient-to-r from-[#f8bfbf] to-[#ee8c8c] px-[1.5rem] py-[0.7rem] rounded-[25px] shadow-[2px_3px_1px_#ce9797] cursor-pointer transition-all duration-300 ease md:px-[2rem] hover:opacity-[0.6] '>
                    <img src="assets/images/icon-arrow.svg" alt="" />
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}

export default App
