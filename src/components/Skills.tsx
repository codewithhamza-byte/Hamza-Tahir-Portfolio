import { Column, Heading, Line, Row, Text } from "@once-ui-system/core";
import { person } from "@/resources";
import {
  SiWordpress,
  SiShopify,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiPhp,
  SiTypescript,
  SiNodedotjs,
  SiMysql,
} from "react-icons/si";

export const Skills = () => {
  const skillCategories = [
    {
      title: "E-commerce & CMS",
      skills: [
        { name: "WordPress", level: "Expert", icon: SiWordpress, color: "#21759B" },
        { name: "Shopify", level: "Expert", icon: SiShopify, color: "#96BF48" },
        { name: "Hydrogen", level: "Advanced", icon: SiShopify, color: "#96BF48" },
        { name: "Oxygen", level: "Advanced", icon: SiWordpress, color: "#21759B" },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: "Expert", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", level: "Advanced", icon: SiNextdotjs, color: "#000000" },
        { name: "JavaScript", level: "Expert", icon: SiJavascript, color: "#F7DF1E" },
        { name: "TypeScript", level: "Advanced", icon: SiTypescript, color: "#3178C6" },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "PHP", level: "Expert", icon: SiPhp, color: "#777BB4" },
        { name: "Node.js", level: "Intermediate", icon: SiNodedotjs, color: "#339933" },
        { name: "MySQL", level: "Advanced", icon: SiMysql, color: "#4479A1" },
      ],
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "success-strong";
      case "Advanced":
        return "warning-strong";
      case "Intermediate":
        return "neutral-strong";
      default:
        return "neutral-strong";
    }
  };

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
          <Column fillWidth gap="32">
            <Text wrap="balance" onBackground="neutral-weak" variant="body-default-l">
              Specializing in modern web technologies and e-commerce platforms
            </Text>
            {skillCategories.map((category, categoryIndex) => (
              <Column key={category.title} fillWidth gap="16">
                <Text variant="heading-default-s" onBackground="neutral-strong" weight="600">
                  {category.title}
                </Text>
                <Row fillWidth gap="16" wrap>
                  {category.skills.map((skill, skillIndex) => {
                    const IconComponent = skill.icon;
                    return (
                      <Column
                        key={skill.name}
                        padding="20"
                        background="neutral-weak"
                        border="neutral-medium"
                        borderStyle="solid"
                        radius="l"
                        minWidth={160}
                        horizontal="center"
                        align="center"
                        gap="12"
                        style={{ transition: "all 0.2s ease" }}
                      >
                        <IconComponent size={32} color={skill.color} />
                        <Column gap="4" horizontal="center">
                          <Text
                            variant="body-default-s"
                            onBackground="neutral-strong"
                            weight="600"
                            horizontal="center"
                          >
                            {skill.name}
                          </Text>
                          <Text
                            variant="label-default-s"
                            onBackground={getLevelColor(skill.level)}
                            weight="500"
                          >
                            {skill.level}
                          </Text>
                        </Column>
                      </Column>
                    );
                  })}
                </Row>
              </Column>
            ))}
          </Column>
        </Row>
      </Row>
      <Row fillWidth paddingLeft="64" horizontal="end">
        <Line maxWidth={48} />
      </Row>
    </Column>
  );
};