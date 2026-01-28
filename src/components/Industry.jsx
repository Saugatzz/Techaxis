import React from "react";
import { Container, Title, Text, Card, Button, Badge } from "@mantine/core";
import courseImg from "../assets/1886ff2bed64123e58ee40e0ab775e8044d41ac1.jpg";

const courses = Array(6).fill({
  title: "UI/UX Training",
  duration: "3 months",
  image: courseImg,
  tags: ["Figma & Adobe XD", "Portfolio Building", "User Research"],
});

const Industry = () => {
  return (
    <div className="m-14">
      <Title order={2} c="#0F4E6A" fw={700}>
        Industry-Demand IT courses in Nepal
      </Title>

      <Text size="lg" className="mt-4 text-gray-600">
        Choose from industry aligned courses that prepare you for real-world
        challenges.
      </Text>

      <Container fluid className="mt-10 p-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} shadow="sm" radius="md" withBorder>
              <Card.Section className="overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-[200px] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </Card.Section>

              <Title order={4} mt="md">
                {course.title}
              </Title>

              <Text size="sm" c="dimmed" mt={4}>
                Duration: {course.duration}
              </Text>

              <div className="flex gap-2 flex-wrap mt-3 text-black">
                {course.tags.map((tag, i) => (
                  <Badge key={i} variant="light" className="text-black">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-between items-center mt-5">
                <Text size="sm" c="dimmed">
                  Placement by JobAxle
                </Text>
                <Button variant="subtle">Enroll Now →</Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Industry;
