import React from 'react'
import { Title, Text, Card } from '@mantine/core'
import { Carousel } from '@mantine/carousel'
import '@mantine/carousel/styles.css'
import Student1 from '../assets/student1.jpg'
import Student2 from '../assets/student2.jpg'
import Student3 from '../assets/student1.jpg'
import Student4 from '../assets/student2.jpg'

const StudentCard = ({ image, name, role }) => {
  return (
    <Card radius="lg" shadow="sm" p="md" className="w-full">
      <Card.Section>
        <img
          src={image}
          alt={name}
          className="h-64 w-full object-cover rounded-lg"
        />
      </Card.Section>

      <div className="mt-4 text-center">
        <Text fw={600} size="lg">
          {name}
        </Text>
        <Text size="sm" mt={4} c="gray.6">
  Junior Digital Marketing at{' '}
  <span className="text-[#1c7ed6] font-semibold">
    Pagoda Labs
  </span>
</Text>
      </div>
    </Card>
  )
}

const Student = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <Title order={2} fw={700} className="text-[#0c4a6e]">
          Student Success Stories
        </Title>
        <Text c="gray.5" mt="sm" fz="lg" className="max-w-3xl">
          From beginners with no IT background to working professionals upgrading their skills,
          TechAxis students are now working in:
        </Text>
        <div className="mt-12">
          <Carousel
            slideSize="25%"
            slideGap="md"
            align="start"
            slidesToScroll={1}
            loop
            withIndicators
            withControls={false}
          >
            <Carousel.Slide>
              <StudentCard
                image={Student1}
                name="Anupa Binod Khanal"
              />
            </Carousel.Slide>

            <Carousel.Slide>
              <StudentCard
                image={Student2}
                name="Reewaz Neupaney"
              />
            </Carousel.Slide>

            <Carousel.Slide>
              <StudentCard
                image={Student3}
                name="Roshi Thapa"
              />
            </Carousel.Slide>

            <Carousel.Slide>
              <StudentCard
                image={Student4}
                 name="Reewaz Neupaney"
              />
            </Carousel.Slide>
          </Carousel>
        </div>
      </div>
    </section>
  )
}

export default Student