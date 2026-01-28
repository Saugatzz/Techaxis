import React, { useState } from 'react'
import { Text, Button, Title } from '@mantine/core'

const steps = [
  'Free career counseling and skill assessment',
  'Hands-on training with real-world projects',
  'Mentorship and portfolio development',
  'Mock interviews and walking interviews',
  'Placement support through JobAxle',
]

const images = [
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900',
]

const Works = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <Title
          order={2}
          fw={700}
          fz={42}
          className="text-[#0c4a6e]"
        >
          How TechAxis Works?
        </Title>
        <Text c="dimmed" mt="sm" fz="lg" className="max-w-3xl">
          TechAxis was founded with a clear mission to create job-ready IT
          professionals through practical learning and placement support.
        </Text>
        <div className="flex flex-wrap gap-4 mt-10">
          {steps.map((step, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-3 rounded-xl text-sm font-medium transition
                ${
                  activeIndex === index
                    ? 'bg-[#1c7ed6] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              {step}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-16 mt-20 items-center">
          <div>
            <Title order={3} fw={600}>
              {steps[activeIndex]}
            </Title>
            <Text c="dimmed" mt="md" fz="md" lh={1.7}>
              We help students identify the right IT career path through
              one-on-one counseling and skill assessments based on their
              interests, strengths, and market demand.
            </Text>

            <Button
              radius="md"
              size="md"
              mt="xl"
              className="bg-[#1c7ed6]"
            >
              Get Career Guidance
            </Button>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl rotate-[-2deg]">
              <img
                src={images[activeIndex]}
                alt="TechAxis classroom"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Works