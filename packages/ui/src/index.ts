// @servd/ui — React + Tailwind presentational layer. Depends on @servd/core only.
// No networking, no @servd/api, no business logic. Theme comes from ./tokens/theme.css,
// which each app imports once.
//
// Foundation ships ONE reference component (Button) to prove the conventions + CLI.
// The component-rewrite agent (RFC #2) adds the layout primitives and the rest of the
// library here, each as a folder with its own index + *.context.md.

// ── Form primitives (RFC #2 §3.2) — ported from frontend/src/ui/primitives.
export { Button, LinkButton, DropdownButton, buttonClasses } from './primitives/button'
export type {
  ButtonProps,
  LabelledButtonProps,
  IconOnlyButtonProps,
  LinkButtonProps,
  DropdownButtonProps,
  ButtonVariant,
  ButtonSize,
  ButtonWeight,
  ButtonClassOptions,
} from './primitives/button'
export { Input } from './primitives/input'
export type { InputProps } from './primitives/input'
export { Select } from './primitives/select'
export type { SelectProps } from './primitives/select'
export { Switch } from './primitives/switch'
export type { SwitchProps } from './primitives/switch'
export { Textarea } from './primitives/textarea'
export type { TextareaProps } from './primitives/textarea'
export { Checkbox } from './primitives/checkbox'
export type { CheckboxProps } from './primitives/checkbox'

// ── Layout primitives (RFC #2 §3.1) — token-only structure; everything composes on these.
export { Box } from './primitives/layout/box'
export type { BoxProps } from './primitives/layout/box'
export { Flex } from './primitives/layout/flex'
export type { FlexProps } from './primitives/layout/flex'
export { Stack } from './primitives/layout/stack'
export type { StackProps } from './primitives/layout/stack'
export { Row } from './primitives/layout/row'
export type { RowProps } from './primitives/layout/row'
export { Grid } from './primitives/layout/grid'
export type { GridProps } from './primitives/layout/grid'

// ── Typography primitive — the single source for text; screens never raw-style text.
export { Text } from './primitives/text'
export type { TextProps, TextSize, TextWeight, TextAlign } from './primitives/text'
export { Spacer } from './primitives/layout/spacer'
export type { SpacerProps } from './primitives/layout/spacer'
export { Center } from './primitives/layout/center'
export type { CenterProps } from './primitives/layout/center'
export { Responsive, useBreakpoint, useIsMobile } from './primitives/layout/responsive'
export type { ResponsiveProps, Breakpoint } from './primitives/layout/responsive'
export { AppShell, useAppShellNav } from './components/app-shell'
export type { AppShellProps, AppShellNav, AppShellNavState } from './components/app-shell'
export { Pagination } from './components/pagination'
export type { PaginationProps } from './components/pagination'
export { PageNav } from './components/page-nav'
export type { PageNavProps } from './components/page-nav'
export { DataTable } from './components/data-table'
export type { DataTableProps, DataTableColumn } from './components/data-table'
export { Tabs } from './components/tabs'
export type { TabsProps, TabItem } from './components/tabs'
export { Accordion, AccordionItem } from './components/accordion'
export type { AccordionProps, AccordionItemProps } from './components/accordion'
export { Avatar, initialsOf } from './components/avatar'
export type { AvatarProps, AvatarSize, AvatarTone } from './components/avatar'
export { BrandTile } from './components/brand-tile'
export type { BrandTileProps, BrandTileSize } from './components/brand-tile'
export { Thumbnail } from './components/thumbnail'
export type { ThumbnailProps, ThumbnailSize } from './components/thumbnail'
export { DateRangePicker } from './components/date-range-picker'
export type { DateRangePickerProps, DateRangeOption } from './components/date-range-picker'
export { DatePicker } from './components/date-picker'
export type { DatePickerProps } from './components/date-picker'
export { Board, BoardColumn } from './components/board'
export type { BoardProps, BoardColumnProps } from './components/board'
export { FileUpload } from './components/file-upload'
export type { FileUploadProps, UploadedPreview } from './components/file-upload'
export { PhotoTile } from './components/photo-tile'
export type { PhotoTileProps } from './components/photo-tile'
export { ImageCropper } from './components/image-cropper'
export type { ImageCropperProps } from './components/image-cropper'
export { Chart } from './components/chart'
export type {
  ChartProps,
  ChartPoint,
  BarChartProps,
  LineChartProps,
  DonutChartProps,
  DonutSegment,
} from './components/chart'
export { Radio, RadioGroup } from './primitives/radio'
export type { RadioProps, RadioGroupProps } from './primitives/radio'
export { SegmentedControl } from './primitives/segmented-control'
export type { SegmentedControlProps, SegmentedOption } from './primitives/segmented-control'
export { Slider } from './primitives/slider'
export type { SliderProps } from './primitives/slider'
export { Stepper } from './components/stepper'
export type { StepperProps, StepperStep } from './components/stepper'
export { ProgressBar } from './components/progress-bar'
export type { ProgressBarProps } from './components/progress-bar'
export { DeltaChip } from './components/delta-chip'
export type { DeltaChipProps } from './components/delta-chip'
export { ColorSwatch } from './components/color-swatch'
export type { ColorSwatchProps } from './components/color-swatch'
export { Divider } from './components/divider'
export type { DividerProps } from './components/divider'
export { CommandPalette } from './components/command-palette'
export type { CommandPaletteProps } from './components/command-palette'

// ── Domain components (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { Spinner } from './components/spinner'
export type { SpinnerProps } from './components/spinner'
export { Skeleton } from './components/skeleton'
export type { SkeletonProps } from './components/skeleton'
export { QueryState, ErrorState, EmptyState } from './components/query-state'
export type { QueryStateProps, QueryLike, ErrorStateProps, EmptyStateProps } from './components/query-state'
export { QrCode } from './components/qr-code'
export type { QrCodeProps } from './components/qr-code'
export { ErrorBoundary } from './components/error-boundary'
export type { ErrorBoundaryProps } from './components/error-boundary'
export { Badge } from './components/badge'
export type { BadgeProps } from './components/badge'
export { ServdMark } from './components/servd-mark'
export type { ServdMarkProps } from './components/servd-mark'
export { Banner } from './components/banner'
export type { BannerProps } from './components/banner'
export { FormField } from './components/form-field'
export type { FormFieldProps } from './components/form-field'
export { ListRow } from './components/list-row'
export type { ListRowProps } from './components/list-row'
export { NavItem } from './components/nav-item'
export type { NavItemProps } from './components/nav-item'
export { FilterButton } from './components/filter-button'
export type { FilterButtonProps } from './components/filter-button'
export { CategoryPill } from './components/category-pill'
export type { CategoryPillProps, CategoryPillRowProps } from './components/category-pill'
export { Menu } from './components/menu'
export type { MenuProps, MenuItem } from './components/menu'
export { AppearanceOption } from './components/appearance-option'
export type { AppearanceOptionProps } from './components/appearance-option'
export { LoginMethodToggle } from './components/login-method-toggle'
export type { LoginMethodToggleProps, LoginMethod } from './components/login-method-toggle'
export { BillingCycleToggle } from './components/billing-cycle-toggle'
export type { BillingCycleToggleProps, BillingCycle } from './components/billing-cycle-toggle'

// ── Cards (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { StatCard } from './components/stat-card'
export type { StatCardProps } from './components/stat-card'
export { MetricCard } from './components/metric-card'
export type { MetricCardProps } from './components/metric-card'
export { BestSellerCard } from './components/best-seller-card'
export type { BestSellerCardProps } from './components/best-seller-card'
export { ItemCardGrid } from './components/item-card-grid'
export type { ItemCardGridProps } from './components/item-card-grid'
export { ItemCardPopular } from './components/item-card-popular'
export type { ItemCardPopularProps } from './components/item-card-popular'
export { PlanCard } from './components/plan-card'
export type { PlanCardProps } from './components/plan-card'
export { CallCard } from './components/call-card'
export type { CallCardProps } from './components/call-card'
export { OrderCard } from './components/order-card'
export type { OrderCardProps, OrderItem, OrderStatus, PaymentStatus } from './components/order-card'
export { KitchenTicket } from './components/kitchen-ticket'
export type { KitchenTicketProps, TicketItem, TicketStatus } from './components/kitchen-ticket'

// ── Widgets (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { ResendTimer } from './components/resend-timer'
export type { ResendTimerProps } from './components/resend-timer'
export { CallWaiterButton } from './components/call-waiter-button'
export type { CallWaiterButtonProps } from './components/call-waiter-button'
export { AuthTopBar } from './components/auth-top-bar'
export type { AuthTopBarProps } from './components/auth-top-bar'
export { WaiterTabBar } from './components/waiter-tab-bar'
export type { WaiterTabBarProps, WaiterTabItem } from './components/waiter-tab-bar'
export { BottomNav } from './components/bottom-nav'
export type { BottomNavProps, BottomNavItem } from './components/bottom-nav'
export { WaiterStatusStep } from './components/waiter-status-step'
export type { WaiterStatusStepProps, StepState } from './components/waiter-status-step'

// ── Overlays (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { ExportTray } from './components/export-tray'
export type { ExportTrayProps, ExportTrayItem, ExportTrayStatus } from './components/export-tray'
export { Modal } from './components/modal'
export type { ModalProps } from './components/modal'
export { Drawer } from './components/drawer'
export type { DrawerProps, DrawerDirection } from './components/drawer'
export { ConfirmDialog } from './components/confirm-dialog'
export type { ConfirmDialogProps } from './components/confirm-dialog'
export { WelcomeSheet } from './components/welcome-sheet'
export type { WelcomeSheetProps } from './components/welcome-sheet'
export { ItemDetailSheet } from './components/item-detail-sheet'
export type { ItemDetailSheetProps, VariationGroup } from './components/item-detail-sheet'
export { AppearancePicker } from './components/appearance-picker'
export type { AppearancePickerProps, AppearanceChoice } from './components/appearance-picker'
export { WaiterCallModal } from './components/waiter-call-modal'
export type { WaiterCallModalProps, WaiterCallState, WaiterCallStep } from './components/waiter-call-modal'

// ── Tables (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { ComparePlansTable } from './components/compare-plans-table'
export type { ComparePlansTableProps, CompareRow } from './components/compare-plans-table'

// ── Inputs / bars (RFC #2 §3.3) — ported from frontend/src/ui/components.
export { OtpInput } from './components/otp-input'
export type { OtpInputProps } from './components/otp-input'
export { CartBar } from './components/cart-bar'
export type { CartBarProps } from './components/cart-bar'

// ── Toast (RFC #2 §3.3) — view + provider + hook. Ported from frontend/src/ui/components/toast.tsx
// and @shared/context/toast-context (provider lifted into @servd/ui).
export { Toast, ToastProvider, useToast } from './components/toast'
export type { ToastProps, ToastType, ToastProviderProps, ToastContextValue } from './components/toast'

// ── Overlay launcher (RFC #4 Part B) — imperative Overlay singleton + the single OverlayHost.
export { Overlay, OverlayHost } from './overlay'
export type { OverlayHandle, ConfirmOptions, SheetOptions, OverlayEntry } from './overlay'
