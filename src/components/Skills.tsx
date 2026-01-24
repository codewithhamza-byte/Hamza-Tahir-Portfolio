import { Column, Heading, Line, Row, Text } from "@once-ui-system/core";
import { person } from "@/resources";

export const Skills = () => {
  const skills = [
    { name: "WordPress", level: "Expert" },
    { name: "Shopify", level: "Expert" },
    { name: "Hydrogen", level: "Advanced" },
    { name: "Oxygen", level: "Advanced" },
    { name: "React", level: "Expert" },
    { name: "Next.js", level: "Advanced" },
    { name: "TypeScript", level: "Advanced" },
    { name: "PHP", level: "Expert" },
    { name: "JavaScript", level: "Expert" },
    { name: "HTML/CSS", level: "Expert" },
    { name: "Node.js", level: "Intermediate" },
    { name: "MySQL", level: "Advanced" },
  ];

  return (
    <Column fillWidth gap="24" marginBottom="l">
      <Row fillWidth paddingRight="64">
        <Line maxWidth={48} />
      </Row>
      <Row fillWidth gap="24" marginTop="40" s={{ direction: "column" }}>
        <Row flex={1} paddingLeft="l" paddingTop="24">
          <Heading as="h2" variant="display-strong-xs" wrap="balance">
            Technical Expertise
          </Heading>
        </Row>
        <Row flex={3} paddingX="20">
          <Column fillWidth gap="16">
            <Text wrap="balance" onBackground="neutral-weak" variant="body-default-l">
              Specializing in modern web technologies and e-commerce platforms
            </Text>
            <Row fillWidth gap="12" wrap>
              {skills.map((skill, index) => (
                <Column
                  key={skill.name}
                  padding="16"
                  background="neutral-weak"
                  border="neutral-medium"
                  borderStyle="solid"
                  radius="m"
                  minWidth={120}
                  horizontal="center"
                  align="center"
                  gap="8"
                >
                  <Text variant="body-default-s" onBackground="neutral-strong" weight="default">
                    {skill.name}
                  </Text>
                  <Text variant="label-default-s" onBackground="neutral-medium">
                    {skill.level}
                  </Text>
                </Column>
              ))}
            </Row>
          </Column>
        </Row>
      </Row>
      <Row fillWidth paddingLeft="64" horizontal="end">
        <Line maxWidth={48} />
      </Row>
    </Column>
  );
};