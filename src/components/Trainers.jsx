import React from 'react'
import { Title, Text, Button, Group } from '@mantine/core'
import '@mantine/carousel/styles.css'
import { Carousel } from '@mantine/carousel'
import Trainerimg from '../assets/riwajdai.jpg'
import Trainerimg2 from '../assets/arkodidi.jpg'

const TrainerCard = ({ image, name, role }) => {
  return (
    <div className="relative group w-full aspect-square rounded-xl overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="
          absolute inset-0
          bg-black/60
          opacity-0
          group-hover:opacity-100
          transition-all duration-500 ease-out
          flex flex-col justify-end
          p-6
        "
      >
        <div
          className="
            translate-y-6
            group-hover:translate-y-0
            transition-all duration-500
          "
        >
          <Text fw={600} size="lg" c="white">
            {name}
          </Text>

          <Text size="sm" c="gray.3" mt={4}>
            {role}
          </Text>

          <Group mt="md">
            <Button size="sm" radius="md" variant="white">
              Watch Video
            </Button>

            <Button
              size="sm"
              radius="md"
              className="bg-[#1c7ed6]"
            >
              View Full Profile
            </Button>
          </Group>
        </div>
      </div>
    </div>
  )
}

const Trainers = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <Title order={2} fw={700} className="text-[#0c4a6e]">
        Meet Our Industry-Experienced Trainers
      </Title>

      <Text c="gray.5" mt="sm" fz="lg" className="max-w-3xl">
        Our trainers are professionals actively working in the IT industry.
      </Text>
      <div className="mt-10">
        <Carousel
          slideSize="33.333333%"
          slideGap="md"
          align="start"
          slidesToScroll={3}
          loop
          withIndicators
          withControls={false}
        >
          <Carousel.Slide>
            <Group justify="center">
              <TrainerCard
                image={Trainerimg}
                name="Riwaj Neupane"
                role="Digital Marketing Head at TechAxis"
              />
            </Group>
          </Carousel.Slide>

          <Carousel.Slide>
            <Group justify="center">
              <TrainerCard
                image= {Trainerimg2}
                name="Aarati Shrestha"
                role="UI/UX Designer"
              />
            </Group>
          </Carousel.Slide>

          <Carousel.Slide>
            <Group justify="center">
              <TrainerCard
                image={Trainerimg}
                name="Sujan Thapa"
                role="Full Stack Developer"
              />
            </Group>
          </Carousel.Slide>
        </Carousel>
      </div>
    </div>
  )
}

export default Trainers