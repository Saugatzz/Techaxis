import React, { useState } from 'react'
import { Container, Title, Text } from '@mantine/core'

const items = [
  {
    id: 1,
    text: 'Practical, project-based IT training',
    img: 'https://images.unsplash.com/photo-1768947563931-e53cabb7bd2c?w=600&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    text: 'Industry mentors with real-world experience',
    img: 'https://images.unsplash.com/photo-1768325400062-2b63fec226c3?w=600&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    text: 'Train → Intern → Place learning approach',
    img: 'https://images.unsplash.com/photo-1768590398058-e87ffe8c2527?w=600&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    text: 'Placement support through JobAxle',
    img: 'https://images.unsplash.com/photo-1768695089167-293dd344cc87?w=600&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    text: 'RemoteAxle LMS for continuous learning',
    img: 'https://images.unsplash.com/photo-1768592068933-d5291708b2a1?w=600&auto=format&fit=crop&q=60',
  },
]

const Choose = () => {
  const [activeId, setActiveId] = useState(null)

  const activeItem = items.find((item) => item.id === activeId)

  return (
    <div className="px-8 mx-16">
      <Container size="xl" py="xl" className="m-0">
        <Title order={2} fw={700}>
          <span className="text-blue-600">Why Choose TechAxis?</span>
        </Title>

        <Text c="dimmed" mt="sm">
          TechAxis was formed with a clear mission{' '}
          <span className="text-black">
            to create job-ready IT professionals through practical learning and
            placement support.
          </span>
        </Text>

        <div
  className="flex items-start mt-10 gap-[100px]"
  onMouseLeave={() => setActiveId(null)}
>

          <div className="flex flex-col gap-14 w-[480px] shrink-0">
            {items.map((item) => {
              const isActive = activeId === item.id

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`text-2xl leading-none cursor-pointer transition-all duration-300 px-2 py-[4px] rounded-md
                    ${
                      isActive
                        ? 'text-white font-semibold bg-slate-500'
                        : 'text-gray-400'
                    }
                  `}
                >
                  {item.text}
                </div>
              )
            })}
          </div>
          <div className="flex-1 h-[420px] flex items-center justify-center">
            {activeItem && (
              <img
                src={activeItem.img}
                alt=""
                className="w-full h-full object-cover rounded-lg transition-opacity duration-300"
              />
            )}
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Choose
