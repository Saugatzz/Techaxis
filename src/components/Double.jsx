import React, { useRef } from 'react'
import { Button, Container, Text, Title, Card, Avatar, Group } from '@mantine/core'
import { Carousel } from '@mantine/carousel'
import Autoplay from 'embla-carousel-autoplay'

const Double = () => {
  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  )

  return (
    <>
      <div className="flex items-center justify-between px-8 mx-16">
        <Container size="lg" py="xl" className="m-0">
          <Title order={2} c="#0F4E6A" fw={700}>
            <span style={{ color: '#1c7ed6' }}>What</span> Our Students Say
          </Title>

          <Text c="dimmed" mt="sm">
            Real stories from learners who transformed their careers with TechAxis
          </Text>
        </Container>

        <Button variant="filled">
          View all Success Stories
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-8 mx-16 mt-10 items-center">
        <Carousel
          plugins={[autoplay.current]}
          withControls={false}
          withIndicators
          loop
          className="rounded-xl overflow-hidden"
        >
          <Carousel.Slide>
            <iframe className="w-full h-[350px] object-cover rounded-xl" width="1521" height="613" src="https://www.youtube.com/embed/vz1RlUyrc3w?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige" title="React JS roadmap | chai aur react series" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          </Carousel.Slide>

          <Carousel.Slide>
            <iframe className="w-full h-[350px] object-cover rounded-xl" width="1521" height="613" src="https://www.youtube.com/embed/6VH03cy0234" title="Kisne Laya Jethya Ke Liye Gaon se Shudh Desi Ghee ! | FULL MOVIE | Taarak Mehta Ka Ooltah Chashmah" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </Carousel.Slide>

          <Carousel.Slide>
            <iframe className="w-full h-[350px] object-cover rounded-xl" width="1521" height="613" src="https://www.youtube.com/embed/zJ3zaNjAkDE" title="Hitler and the Apostles of Evil | Full Documentary In English" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </Carousel.Slide>
        </Carousel>
        <Carousel
          plugins={[autoplay.current]}
          withControls={false}
          withIndicators
          loop
        >
          <Carousel.Slide>
            <Card radius="xl" p="xl" shadow="sm">
              <Text size="lg" c="dimmed" mb="xl">
                “Friendly mentors, real projects, and proper career guidance.
                Highly recommended. Friendly mentors, real projects, and
                proper career guidance.”
              </Text>

              <Group>
                <Avatar
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  size="lg"
                  radius="xl"
                />
                <div>
                  <Text fw={600}>Nirmala Mgrt</Text>
                  <Text size="sm">⭐⭐⭐⭐⭐</Text>
                </div>
              </Group>
            </Card>
          </Carousel.Slide>

          <Carousel.Slide>
            <Card radius="xl" p="xl" shadow="sm">
              <Text size="lg" c="dimmed" mb="xl">
                “Friendly mentors, real projects, and proper career guidance.
                Highly recommended. Friendly mentors, real projects, and
                proper career guidance.”
              </Text>

              <Group>
                <Avatar
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  size="lg"
                  radius="xl"
                />
                <div>
                  <Text fw={600}>Nirmala Mgrt</Text>
                  <Text size="sm">⭐⭐⭐⭐⭐</Text>
                </div>
              </Group>
            </Card>
          </Carousel.Slide>
        </Carousel>

      </div>
    </>
  )
}

export default Double
