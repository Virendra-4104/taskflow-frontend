import { MoveRight } from "lucide-react"
import { Link } from "react-router"

const Hero = () => {

  const heroRightSCard = [
    {
      id: 1,
      cardName: "To do",
      color: "bg-text-mute"
    },
    {
      id: 2,
      cardName: "In Progress",
      color: "bg-current-soft"
    },
    {
      id: 3,
      cardName: "Done",
      color: "bg-current-dark"
    },
  ]

  return (
    <section id="hero" className="mt-12 scroll-mt-20 sm:flex sm:gap-5 w-full lg:gap-30 lg:text-base">
      <div className="flex flex-col justify-center items-center sm:w-1/2 sm:items-start ">
        <span className="text-current-primary bg-current-dark/10 px-3 py-2 border border-current-dark rounded-full sm:text-sm">TASK & PROJECT MANAGEMENT </span>
        <h1 className="text-text-primary pt-3 font-extrabold text-4xl sm:text-5xl sm:my-3">Work, in motion.</h1>
        <p className="text-text-mute  text-center mt-3 sm:text-start sm:my-3 sm:pr-30">Taskflow gives your projects a single pipeline — create tasks, assign them, discuss them, and watch them move from to do to done. No spreadsheet required.</p>
        <div className="w-full flex flex-col sm:flex-row sm:gap-5">
          <Link to="register" className="flex justify-center items-center gap-2 bg-accent-primary text-bg-1 w-full px-3 py-2 text-lg font-medium rounded-xl mt-3 sm:w-fit lg:text-base">Get Started Free <MoveRight /></Link>
          <Link to="login" className="text-text-primary text-center bg-bg-4 px-3 py-2 mt-4 rounded-xl font-medium lg:text-base">Sign in</Link>
        </div>
      </div>

      <div className="w-full mt-6 bg-bg-3 shadow-text-mute shadow-xl/30 rounded-xl px-2 sm:w-1/3 h-fit">
        <div className="flex justify-between items-center py-2">
          <p className="text-text-mute text-sm">SHIP IT - LIVE BOARD</p>
          <span className="bg-current-primary w-2 h-2 rounded-full"></span>
        </div>
        <div className="flex justify-between w-full gap-2">
          {heroRightSCard.map((data) => (
            <div className=" bg-bg-4 w-1/3 h-30 px-2 py-1" key={data.id}>
              <p className="text-text-mute flex justify-start items-center gap-1 text-sm">
                <span className={`${data.color} w-2 h-2 rounded-full`} />
                {data.cardName}
              </p>
            </div>
          ))}
        </div>
        <p className="text-text-mute py-2">Every task moves through one pipeline — no more status updates lost in chat.</p>
      </div>

    </section>
  )
}

export default Hero
