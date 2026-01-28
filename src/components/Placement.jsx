import React, { useState } from 'react'
import { Text, Button } from '@mantine/core'

const features = [
  {
    id: 1,
    title: 'Interview preparation and guidance',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900',
  },
  {
    id: 2,
    title: 'Walking interviews with hiring companies',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900',
  },
  {
    id: 3,
    title: 'Internship and job opportunities',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900',
  },
  {
    id: 4,
    title: 'Career support aligned with industry demand',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900',
  },
]

const Placement = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeFeature = features[activeIndex]

  return (
    <div className="bg-gradient-to-br from-[#0F4E6A] to-[#0B3E55] text-white py-20">
      <div className="mx-16 flex gap-16 items-start">
        <div className="max-w-xl">
          <Text size="xl" fw={700}>
            Placements
          </Text>

          <Text size="lg" className="mt-4 text-gray-200">
            TechAxis works closely with IT companies, startups, and digital
            agencies across Nepal to support student employment.
          </Text>

          <div className="inline-block mt-6 px-5 py-2 rounded-full border border-white/40 text-sm">
            Placement Support by JobAxle
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5">
            {features.map((feature, index) => {
              const isActive = activeIndex === index

              return (
                <button
                  key={feature.id}
                  onClick={() => setActiveIndex(index)}
                  className={`text-left p-5 rounded-xl border transition-all duration-300
                    ${
                      isActive
                        ? 'bg-white/15 border-white text-white'
                        : 'border-white/20 text-gray-200 hover:bg-white/10'
                    }
                  `}
                >
                  {feature.title}
                </button>
              )
            })}
          </div>

          <Button radius="xl" size="md" className="mt-8 bg-[#1c7ed6]">
            Get Career Guidance
          </Button>
        </div>

        <div className="flex-1">
          <div className="relative w-full h-[420px] rounded-2xl overflow-hidden bg-white/10 backdrop-blur-md">
            <img
              src={activeFeature.img}
              alt=""
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Placement
