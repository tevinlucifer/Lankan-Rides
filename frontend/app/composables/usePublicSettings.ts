import { onMounted } from 'vue'

interface PublicConfigResponse {
  success: boolean
  settings?: Partial<PublicWebsiteSettings>
}

type VehicleCategory = 'Sedan' | 'SUV' | 'KDH' | 'Hatchback'

const PUBLIC_SETTINGS_REFRESH_INTERVAL = 10_000
let publicSettingsRefreshTimer: number | undefined
let refreshPublicSettings: (() => Promise<void>) | undefined
let isRefreshingPublicSettings = false

function refreshVisiblePublicSettings() {
  if (
    document.visibilityState !== 'visible'
    || !refreshPublicSettings
    || isRefreshingPublicSettings
  ) {
    return
  }

  isRefreshingPublicSettings = true
  void refreshPublicSettings()
    .catch((error: unknown) => {
      console.error('Unable to refresh public website settings.', error)
    })
    .finally(() => {
      isRefreshingPublicSettings = false
    })
}

export interface PublicWebsiteSettings {
  companyName: string
  logoUrl: string
  heroTitle: string
  heroDescription: string
  contactPhone: string
  whatsappNumber: string
  bookingEmail: string
  workingHours: string
  physicalAddress: string
  footerText: string
  socialLinks: string
  seoTitle: string
  seoDescription: string
  currency: string
  rateSedan: number
  rateSUV: number
  rateHatch: number
  rateKDH: number
  categories: Record<VehicleCategory, boolean>
  flightRequired: boolean
  nationalityRequired: boolean
  passengerFieldRequired: boolean
}

const defaultSettings: PublicWebsiteSettings = {
  companyName: 'Lankan Rides',
  logoUrl: '',
  heroTitle: 'Discover Sri Lanka, one ride at a time.',
  heroDescription: 'From airport pickups to island tours, explore Sri Lanka with a trusted local driver.',
  contactPhone: '+94 11 234 5678',
  whatsappNumber: '+94 77 123 4567',
  bookingEmail: 'bookings@lankanrides.lk',
  workingHours: '24/7',
  physicalAddress: '',
  footerText: '',
  socialLinks: '',
  seoTitle: 'Lankan Rides - Private Island Tours & Car Rental in Sri Lanka',
  seoDescription: 'Explore Sri Lanka with trusted local drivers. Book airport transfers, comfortable sedans, luxury SUVs, and custom multi-day island tours with Lankan Rides.',
  currency: 'LKR',
  rateSedan: 120,
  rateSUV: 250,
  rateHatch: 95,
  rateKDH: 280,
  categories: { Sedan: true, SUV: true, KDH: true, Hatchback: true },
  flightRequired: false,
  nationalityRequired: false,
  passengerFieldRequired: true,
}

export async function usePublicSettings() {
  const apiBase = useRuntimeConfig().public.apiBase.replace(/\/+$/, '')
  const { data, error, refresh } = await useFetch<PublicConfigResponse>(
    `${apiBase}/api/public-config`,
    {
      key: 'backoffice-public-config',
      default: () => ({ success: false }),
    },
  )

  onMounted(() => {
    refreshPublicSettings = () => refresh({ dedupe: 'defer' })
    if (publicSettingsRefreshTimer !== undefined) return

    publicSettingsRefreshTimer = window.setInterval(
      refreshVisiblePublicSettings,
      PUBLIC_SETTINGS_REFRESH_INTERVAL,
    )
    window.addEventListener('focus', refreshVisiblePublicSettings)
    document.addEventListener('visibilitychange', refreshVisiblePublicSettings)
    refreshVisiblePublicSettings()
  })

  const settings = computed<PublicWebsiteSettings>(() => {
    const remoteSettings = data.value?.success ? data.value.settings : undefined
    return {
      ...defaultSettings,
      ...remoteSettings,
      heroTitle: remoteSettings?.heroTitle?.trim() || defaultSettings.heroTitle,
      heroDescription: remoteSettings?.heroDescription?.trim() || defaultSettings.heroDescription,
      categories: {
        ...defaultSettings.categories,
        ...(remoteSettings?.categories || {}),
      },
    }
  })
  const unavailable = computed(() => Boolean(error.value) || data.value?.success !== true)

  return { settings, error, unavailable, refresh }
}
