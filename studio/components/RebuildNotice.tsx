import {Card, Flex, Stack, Text} from '@sanity/ui'
import type {LayoutProps} from 'sanity'

/**
 * Reminds editors that the public site is a static export:
 * published changes appear after the next GitHub Pages deployment.
 */
export function RebuildNotice(props: LayoutProps) {
  return (
    <Flex direction="column" height="fill">
      <Card padding={2} tone="primary" borderBottom>
        <Stack>
          <Text size={1} align="center">
            The portfolio is a static site. Published changes go live after the next GitHub Pages deployment
            (automatic when the publish webhook is configured).
          </Text>
        </Stack>
      </Card>
      <Flex flex={1} direction="column" style={{minHeight: 0}}>
        {props.renderDefault(props)}
      </Flex>
    </Flex>
  )
}
