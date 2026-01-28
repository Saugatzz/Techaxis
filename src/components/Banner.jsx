import React, { useRef } from 'react'
import { Carousel } from '@mantine/carousel'
import Autoplay from 'embla-carousel-autoplay'

const Banner = () => {
  const autoplay = useRef(
    Autoplay({ delay: 2000, pauseOnHover: true, stopOnInteraction: false, })
  )

  return (
    <div className="bg-white py-16">
      <div className="text-center max-w-3xl mx-auto px-4 mb-10">
        <p className="text-gray-700">
          <span className="font-semibold text-[#0F4E6A]">TechAxis</span> works closely
          with IT companies, startups, and digital agencies across Nepal
          to support student employment.
        </p>
      </div>

      <div className="flex justify-center">
        <Carousel
          plugins={[autoplay.current]}
          withControls={false}
          withIndicators={false}
          loop
          slideSize="20%"
          slideGap="md"
          align="start"
          slidesToScroll={1}
          containScroll="trimSnaps"
          height={120}
          className="w-full max-w-7xl"
        >
          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/Z8KUm" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>
          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/BXCxR" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>
          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/G4hwH" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>
          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/Z8KUm" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>

          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/BXCxR" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>

          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/G4hwH" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>

          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/Z8KUm" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>

          <Carousel.Slide>
            <div className="flex justify-center items-center h-full">
              <img src="https://shorturl.at/BXCxR" alt="" className="h-20 object-contain" />
            </div>
          </Carousel.Slide>
        </Carousel>
      </div>
    </div>
  )
}

export default Banner
