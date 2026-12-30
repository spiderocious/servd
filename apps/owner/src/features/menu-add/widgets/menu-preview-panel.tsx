// @figma-part "Preview panel" (owner.menu-add)
import { Box, Stack, Text } from '@servd/ui'

const PREVIEW_GRADIENT =
  'linear-gradient(135deg, #f5f7ff 7%, #ccdbfc 43%, #6b8ff2 79%)'

/** The skeleton menu sections shown in the floating preview card (Figma 2187:14662–14702). */
const PREVIEW_SECTIONS: { title: string; bars: number[] }[] = [
  { title: 'Peppersoup', bars: [120, 157, 124] },
  { title: 'Rice', bars: [120, 157] },
  { title: 'Drinks', bars: [120, 157] },
]

/**
 * The right-hand gradient preview panel on Create-a-menu (Figma 2187:14659). A decorative, aria-hidden
 * mock of the guest menu — a floating white card titled with the live menu name and skeleton dish rows.
 * App-local + inline-styled (gradient, skeleton bars); purely presentational.
 */
export function MenuPreviewPanel({ menuName }: { menuName: string }) {
  return (
    <Box
      aria-hidden="true"
      style={{
        position: 'relative',
        height: '100%',
        width: 640,
        flexShrink: 0,
        overflow: 'hidden',
        borderRadius: 20,
        border: '1px solid #ccdbfc',
        backgroundImage: PREVIEW_GRADIENT,
      }}
    >
      <Box
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          height: 560,
          width: 440,
          overflow: 'hidden',
          borderRadius: 14,
          background: 'rgba(255, 255, 255, 0.85)',
          paddingInline: 22,
          paddingTop: 22,
        }}
      >
        <Text size="sm" tone="text-muted" truncate>
          {menuName || 'Lunch menu'}
        </Text>
        {PREVIEW_SECTIONS.map((section) => (
          <Stack key={section.title} gap={3}>
            <Text size="body-sm" tone="text-muted">
              {section.title}
            </Text>
            {section.bars.map((width, i) => (
              <Box
                key={i}
                style={{ display: 'flex', width: '100%', alignItems: 'center', gap: 12 }}
              >
                <Box
                  style={{ width: 32, height: 32, flexShrink: 0, borderRadius: 7, background: '#ececea' }}
                />
                <Box
                  style={{ width, height: 10, flexShrink: 0, borderRadius: 99, background: 'rgba(31,28,26,0.08)' }}
                />
                <Box style={{ flex: 1 }} />
                <Box
                  style={{ width: 56, height: 10, flexShrink: 0, borderRadius: 99, background: 'rgba(31,28,26,0.06)' }}
                />
              </Box>
            ))}
          </Stack>
        ))}
      </Box>
    </Box>
  )
}
