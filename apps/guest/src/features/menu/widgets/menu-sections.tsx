// @figma-part "Storefront" (guest.menu)
import { Box, DishCard, Grid, PopularDishCard, Row, Stack, Text } from '@servd/ui'
import { Medal } from '@icons'
import type { GuestCategory, GuestItem } from '../../../data/types'
import { displayPrice, formatNaira, variationsFor } from '../../../data/use-cart'

/** "Ready in 20 mins" — the Figma phrasing; omitted when the dish has no prep time. */
function prepLabel(it: GuestItem): string | undefined {
  return it.prepMinutes ? `Ready in ${it.prepMinutes} mins` : undefined
}

/** "From ₦X" when the dish is priced by its variations, else the flat price. */
function priceLabel(it: GuestItem): string {
  const priced = it.basePrice === null && variationsFor(it).some((v) => v.price)
  return `${priced ? 'From ' : ''}${formatNaira(displayPrice(it))}`
}

function SectionTitle({ children, icon }: Readonly<{ children: string; icon?: boolean }>) {
  return (
    <Row gap={1} align="center">
      {icon ? <Medal size={16} aria-hidden="true" /> : null}
      <Text as="h2" size="xl" font="display" tone="text">
        {children}
      </Text>
    </Row>
  )
}

/**
 * The storefront body: a "Popular" row of large cards (3-up on desktop, a swipe strip on phone), then one
 * section per category as a grid of dish tiles (5-up desktop · 2-up phone). Section ids (`menu-popular`,
 * `menu-<id>`) are the scroll targets of the category chips. Shared by the live storefront and the owner
 * preview so both render identically.
 */
export function MenuSections({
  popular,
  categories,
  isPhone,
  onOpen,
}: Readonly<{
  popular: GuestItem[]
  categories: GuestCategory[]
  isPhone: boolean
  onOpen: (itemId: string) => void
}>) {
  return (
    <Stack gap={isPhone ? 4 : 6}>
      {popular.length > 0 && (
        <Box id="menu-popular" style={{ scrollMarginTop: 160 }}>
          <Stack gap={4}>
            <SectionTitle icon>Popular</SectionTitle>
            {isPhone ? (
              <Box style={{ overflowX: 'auto', marginInline: -12, paddingInline: 12, scrollbarWidth: 'none' }}>
                <Row gap={3} style={{ width: 'max-content' }}>
                  {popular.map((it) => (
                    <Box key={it.id} style={{ width: 212, flexShrink: 0 }}>
                      <PopularDishCard
                        name={it.name}
                        price={formatNaira(displayPrice(it))}
                        prepTime={it.prepMinutes ? `${it.prepMinutes} minutes` : undefined}
                        imageUrl={it.photoUrl}
                        soldOut={it.soldOut}
                        onClick={() => onOpen(it.id)}
                      />
                    </Box>
                  ))}
                </Row>
              </Box>
            ) : (
              <Grid cols={{ base: 1, md: 3 }} gap={4}>
                {popular.map((it) => (
                  <PopularDishCard
                    key={it.id}
                    name={it.name}
                    price={formatNaira(displayPrice(it))}
                    prepTime={it.prepMinutes ? `Ready in ${it.prepMinutes} mins` : undefined}
                    imageUrl={it.photoUrl}
                    soldOut={it.soldOut}
                    onClick={() => onOpen(it.id)}
                  />
                ))}
              </Grid>
            )}
          </Stack>
        </Box>
      )}

      {categories.map((category) => (
        <Box key={category.id} id={`menu-${category.id}`} style={{ scrollMarginTop: 160 }}>
          <Stack gap={4}>
            <SectionTitle>{category.name}</SectionTitle>
            <Grid cols={{ base: 2, md: 3, lg: 5 }} gap={isPhone ? 3 : 4}>
              {category.items.map((it) => (
                <DishCard
                  key={it.id}
                  name={it.name}
                  price={priceLabel(it)}
                  prepTime={isPhone ? undefined : prepLabel(it)}
                  imageUrl={it.photoUrl}
                  soldOut={it.soldOut}
                  onClick={() => onOpen(it.id)}
                />
              ))}
            </Grid>
          </Stack>
        </Box>
      ))}
    </Stack>
  )
}
