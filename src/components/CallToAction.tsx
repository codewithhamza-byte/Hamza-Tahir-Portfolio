import { Button, Column, Heading, Line, Row, Text } from "@once-ui-system/core";
import { about, work } from "@/resources";

export const CallToAction = () => {
  return (
    <Column fillWidth gap="24" marginBottom="l" horizontal="center">
      <Row fillWidth paddingRight="64">
        <Line maxWidth={48} />
      </Row>
      <Column fillWidth gap="16" horizontal="center" maxWidth="s">
        <Heading as="h2" variant="display-strong-s" wrap="balance">
          Ready to Bring Your Ideas to Life?
        </Heading>
        <Text wrap="balance" onBackground="neutral-weak" variant="body-default-l">
          Let's collaborate on your next WordPress theme, Shopify store, or React application.
          I'm always excited to work on innovative projects that make a difference.
        </Text>
        <Row gap="12" marginTop="16">
          <Button
            id="work"
            data-border="rounded"
            href={work.path}
            variant="primary"
            size="m"
            weight="default"
            arrowIcon
          >
            View My Work
          </Button>
          <Button
            id="about"
            data-border="rounded"
            href={about.path}
            variant="secondary"
            size="m"
            weight="default"
            arrowIcon
          >
            Learn More About Me
          </Button>
        </Row>
      </Column>
      <Row fillWidth paddingLeft="64" horizontal="end">
        <Line maxWidth={48} />
      </Row>
    </Column>
  );
};