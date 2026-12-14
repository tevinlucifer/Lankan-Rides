<script setup lang="ts">
const { settings: pricing, unavailable: pricingUnavailable } = await usePublicSettings()

const destinations = [
  {
    name: 'Ella',
    caption: 'Mountain views and scenic train rides.',
    image: '/Ella.webp',
  },
  {
    name: 'Kandy',
    caption: 'A lakeside city rich in culture and history.',
    image: '/kandy.webp',
  },
  {
    name: 'Galle',
    caption: 'Explore the historic fort by the coast.',
    image: '/Galle.webp',
  },
  {
    name: 'Mirissa',
    caption: 'Relax on golden beaches by the Indian Ocean.',
    image: '/Mirissa.webp',
  },
  {
    name: 'Arugam Bay',
    caption: 'Ride the waves and unwind on Sri Lanka’s east coast.',
    image: '/Arugambay.webp',
  },
]

const vehicles = [
  {
    name: 'Sedan',
    subtitle: 'Long Distance Comfort',
    rateKey: 'rateSedan',
    type: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Automatic',
    class: 'Comfort',
    seats: '4 Seats',
    rating: '5.0',
    reviews: '120+',
    image: '/Sedan.webp',
    description: 'A refined, spacious ride for smooth highway journeys and city cruising.',
  },
  {
    name: 'SUV',
    subtitle: 'Island Explorer (Prado style)',
    rateKey: 'rateSUV',
    type: 'SUV',
    fuel: 'Diesel / Petrol',
    transmission: 'Automatic',
    class: 'Premium',
    seats: '7 Seats',
    rating: '4.9',
    reviews: '145+',
    image: '/SUV.webp',
    description: 'Extra room, robust 4x4 capability, and a high ride for hill country trails.',
  },
  {
    name: 'Hatchback',
    subtitle: 'City & Coastal Hopper',
    rateKey: 'rateHatch',
    type: 'Hatchback',
    fuel: 'Petrol / Hybrid',
    transmission: 'Automatic',
    class: 'Economy',
    seats: '4 Seats',
    rating: '4.8',
    reviews: '90+',
    image: '/Hatchback.webp',
    description: 'Compact, fuel-efficient, and ideal for navigating narrow colonial streets.',
  },
  {
    name: 'Van',
    subtitle: 'Group & Family Travel (KDH)',
    rateKey: 'rateKDH',
    type: 'KDH',
    fuel: 'Diesel',
    transmission: 'Automatic',
    class: 'Spacious',
    seats: '10 Seats',
    rating: '4.9',
    reviews: '210+',
    image: '/Van.webp',
    description: 'High-roof comfort with ample luggage space for family tours and groups.',
  },
] as const

const { app } = useRuntimeConfig()

function publicAsset(path: string) {
  return `${app.baseURL}${path.replace(/^\/+/, '')}`
}
</script>

<template>
  <!-- Hero (Laptop viewport optimized height without unnecessary scroll) -->
  <section
    class="relative isolate mx-0 my-4 h-[78vh] min-h-[550px] overflow-hidden rounded-3xl md:mx-3 xl:mx-4"
  >
    <video
      class="absolute inset-0 z-0 size-full object-cover"
      autoplay
      muted
      loop
      playsinline
      aria-hidden="true"
    >
      <source
        :src="publicAsset('/hill-country-scenic-shot.mp4')"
        type="video/mp4"
      />
    </video>

    <div class="absolute inset-0 z-10 bg-black/40"></div>

    <div
      class="relative z-20 mx-auto flex h-full max-w-7xl items-center px-6 pt-1 pb-16 lg:px-16"
    >
      <div class="mx-auto max-w-2xl text-center text-white">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">
          Private rides · Local knowledge
        </p>

        <h1 class="mt-4 text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          {{ pricing.heroTitle }}
        </h1>

        <p class="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/85 sm:text-base md:text-lg">
          {{ pricing.heroDescription }}
        </p>

        <div class="mt-6 flex flex-wrap justify-center gap-4">
          <NuxtLink
            to="/booking"
            class="rounded-full border border-transparent bg-[#f97316] px-6 py-3.5 font-semibold text-[#18392d] transition-colors hover:border-white hover:bg-transparent hover:text-white focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2"
          >
            Plan your ride
          </NuxtLink>

          <NuxtLink
            to="/destinations"
            class="rounded-full border border-white/70 px-6 py-3.5 font-semibold text-white transition-colors hover:border-[#f97316] hover:bg-[#f97316] hover:text-black"
          >
            Explore destinations
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>

  <!-- Our vehicles -->
  <section class="bg-white px-6 pt-10 pb-16 text-[#20231f] md:px-10 md:pt-12 md:pb-20">
    <div class="mx-auto max-w-7xl">
      <p v-if="pricingUnavailable" role="status" class="mb-4 text-center text-sm text-amber-800">
        Live prices could not be loaded. Default prices are shown.
      </p>
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#bd6b28]">
          Find your perfect ride
        </p>

        <h2 class="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Choose your way around the island
        </h2>

        <p class="mt-4 text-base leading-7 text-[#6b6d68]">
          From comfortable city rides to roomier adventures, choose a vehicle
          that suits your journey.
        </p>
      </div>

      <p
        v-if="!vehicles.some(vehicle => pricing.categories[vehicle.type])"
        class="mt-8 text-center text-sm text-[#6b6d68]"
      >
        No vehicle categories are currently available.
      </p>

      <!-- Vehicle Cards Grid -->
      <div v-else class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="vehicle in vehicles.filter(vehicle => pricing.categories[vehicle.type])"
          :key="vehicle.name"
          class="group row-span-5 grid min-h-[420px] grid-rows-subgrid gap-y-2.5 overflow-hidden rounded-3xl border border-[#eceae4] bg-white px-6 pt-5 pb-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <!-- Row 1: Top Name/Subtitle & Rating -->
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-xl font-bold text-[#20231f]">
                {{ vehicle.name }}
              </h3>
              <p class="mt-0.5 text-sm leading-5 text-[#6b6d68]">
                {{ vehicle.subtitle }}
              </p>
            </div>
            <div class="flex shrink-0 items-center gap-1 pt-1 text-sm font-semibold text-[#20231f]">
              <span class="text-amber-500">★</span>
              <span>{{ vehicle.rating }}</span>
              <span class="text-xs text-[#6b6d68]">({{ vehicle.reviews }})</span>
            </div>
          </div>

          <!-- Row 2: Car Image Container (Reduced top spacing while keeping full car size and baseline alignment) -->
          <div class="relative flex h-32 items-end justify-center overflow-hidden rounded-2xl bg-white px-2 pb-1 sm:h-36">
            <img
              :src="publicAsset(vehicle.image)"
              :alt="vehicle.name"
              loading="lazy"
              class="h-44 w-full object-contain object-bottom transition duration-500 group-hover:scale-105 sm:h-48"
            />
          </div>

          <!-- Row 3: Per-kilometer pricing -->
          <p class="text-sm font-semibold text-[#20231f]">
            {{ pricing.currency }} {{ pricing[vehicle.rateKey] }} <span class="font-normal text-[#6b6d68]">/ km</span>
          </p>

          <!-- Row 4: Description -->
          <p class="text-xs leading-5 text-[#6b6d68]">
            {{ vehicle.description }}
          </p>

          <!-- Row 5: Action Button -->
          <div class="pt-1">
            <NuxtLink
              to="/booking"
              class="flex w-full items-center justify-center rounded-2xl bg-[#20231f] py-4 text-center font-semibold text-white transition-colors hover:bg-[#f97316] hover:text-black focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2"
            >
              Book this vehicle
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Top destinations -->
  <section class="bg-[#f8f7f3] px-6 py-16 text-[#20231f] md:px-10 md:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#bd6b28]">
          Find your next stop
        </p>

        <h2 class="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Explore Sri Lanka’s top destinations
        </h2>

        <p class="mt-4 text-base leading-7 text-[#6b6d68]">
          From cool hill country to sunny southern shores, find a place to make
          your own.
        </p>
      </div>

      <div class="mt-10 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
        <NuxtLink
          v-for="(destination, index) in destinations"
          :key="destination.name"
          to="/destinations"
          class="group relative isolate overflow-hidden rounded-2xl bg-[#20231f]"
          :class="
            index === 0
              ? 'sm:row-span-2 sm:min-h-[440px] lg:col-span-2 lg:row-span-2 lg:min-h-[540px]'
              : ''
          "
        >
          <img
            :src="publicAsset(destination.image)"
            :alt="destination.name"
            loading="lazy"
            class="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div
            class="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
          ></div>

          <div class="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <h3 class="text-xl font-semibold md:text-2xl">
              {{ destination.name }}
            </h3>
            <p class="mt-1 max-w-sm text-sm leading-5 text-white/85">
              {{ destination.caption }}
            </p>
          </div>
        </NuxtLink>
      </div>

      <div class="mt-8 text-center">
        <NuxtLink
          to="/destinations"
          class="inline-flex items-center justify-center rounded-full bg-[#f97316] px-6 py-3 font-semibold text-black transition-colors hover:bg-[#ea580c] focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2"
        >
          Explore Destinations
          <span class="ml-2" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>