<template>
  <section id="section-1">
    <div class="relative bg-transparent h-screen w-full flex flex-col justify-center items-center">
      <h1 class="text-center font-bold flex flex-col md:flex-row gap-4 mb-4 md:mb-0">
        <span>ONDO</span>{{ " " }}
        <span>TATTOO</span>{{ " " }}
        <span>BCN</span>
      </h1>
      <p class="hero-tagline">Tattoo studio in Barcelona</p>
      <a :href="business.maps" target="_blank">
        <p class="mt-2 mx-4 text-lg text-center">{{ address }}</p>
      </a>
    </div>

    <div class="relative z-50 flex bg-zinc-900">
      <div class="flex flex-col md:flex-row max-w-7xl m-auto px-10 py-16 gap-6">
        <!-- COLUMN 1 -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col">
            <h2>THE FIRST STEP</h2>
            <span>
              <p>Visit us at the studio or get in touch on Instagram <a :href="business.instagram" target="_blank">@ondotattoo</a> or WhatsApp <a :href="business.whatsapp" target="_blank" rel="noopener">{{ business.whatsappLabel }}</a></p>
              <p>When you contact us, please include:</p>
              <ul class="mb-4">
                <li>A clear description of your tattoo idea (placement and approximate size in cm).</li>
                <li>Reference photos or inspiration.</li>
                <li>Your availability (preferred dates and times).</li>
              </ul>
              <p>If you have already chosen your artist, please mention it in your message. If you are not sure who would be the best fit, our friendly manager will be happy to help you find the perfect artist for you.</p>
              <p>We take bookings up to 3 months in advance.</p>
            </span>
          </div>

          <div class="flex flex-col">
            <h2 class="whitespace-pre-wrap">HOW MUCH WILL MY TATTOO COST?</h2>
            <p>Follow the first step and we will send you a quote.</p>
          </div>

          <div class="flex flex-col">
            <h2>HOW SHOULD I PREPARE FOR MY TATTOO?</h2>
            <span>
              <p>In the week before your appointment, keep your skin well moisturised with your favourite cream and stay out of the sun.</p>
              <p>Avoid partying the night before: alcohol can increase bleeding for up to 24 hours, which dilutes the ink and affects your mood, the result of the tattoo and how it heals.</p>
              <p>Sleep well and eat something before you come. Stay hydrated before and during the session. If you feel a bit dizzy, tell us and we will get you a drink. Sugar is your friend at that moment.</p>
              <p>Relax and enjoy the process. You are in good hands! There is nothing to worry about.</p>
            </span>
          </div>

          <div class="flex flex-col">
            <h2>HOW DO I LOOK AFTER MY NEW TATTOO?</h2>
            <span>
              <p>Each tattoo style may need specific care. We will give you a card with personalised instructions after your session.</p>
              <p>The basics for every tattoo: keep it out of the sun, do not submerge it in water (pool, sea, etc.) and avoid saunas for at least 2 weeks.</p>
              <p><a href="/en/aftercare">Full tattoo aftercare guide</a></p>
            </span>
          </div>
        </div>

        <!-- COLUMN 2 -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col">
            <h2>DOES IT HURT?</h2>
            <span>
              <p>Yes! Getting tattooed hurts. But the pain is very bearable and varies a lot from person to person. It depends on the part of the body, the size and the level of detail of the design.</p>
              <p>That said, your brain releases endorphins when it feels pain, and your body loves endorphins. So yes, it hurts… but you might enjoy it a little, and you will surely be back for more.</p>
            </span>
          </div>

          <div class="flex flex-col">
            <h2>HOW LONG DOES A TATTOO TAKE TO HEAL?</h2>
            <span>
              <p>Surface healing takes between 3 and 5 weeks, but the skin needs several months to regenerate completely.</p>
            </span>
          </div>

          <div class="flex flex-col">
            <h2>WALK-INS</h2>
            <span>
              <p>Feeling spontaneous?</p>
              <p>We take walk-ins every day, on a first come, first served basis.</p>
              <p>The quickest way to check same-day availability is to call us on <a :href="`tel:${business.phone}`">{{ business.phoneLabel }}</a> or send a WhatsApp message to <a :href="business.whatsapp" target="_blank" rel="noopener">{{ business.whatsappLabel }}</a></p>
            </span>
          </div>

          <div class="flex flex-col">
            <h2>DO YOU OFFER PRIVATE APPOINTMENTS OUTSIDE THE STUDIO OR WHILE TRAVELLING?</h2>
            <span>
              <p>Yes, we do! Send an email to: <a :href="`mailto:${business.email}`">{{ business.email }}</a></p>
              <p>With the subject: Private tattoo request</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { business } from "../../data/business";

const address = `${business.street}, ${business.postalCode} ${business.city}`.toUpperCase();
</script>

<style scoped></style>