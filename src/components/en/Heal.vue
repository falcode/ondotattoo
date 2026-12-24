<template>
  <section id="section-1">
    <div class="relative bg-transparent h-screen w-full flex flex-col justify-center items-center">
      <h1 class="text-center font-bold flex flex-col md:flex-row gap-4 pt-50% pb-8 md:mb-0">
        <span>HOW DO I LOOK AFTER MY NEW TATTOO?</span>
      </h1>
      <p class="text-center !text-white mx-[10%] pb-8">You have just taken home a work of art on your skin. Now comes the most important part: letting it heal well so it looks the way it deserves. It is not complicated, just follow a few basic rules.</p>
      <a href="#heal" aria-label="See the aftercare steps">
        <CircleChevronDown class="text-[#c2c2c2] w-8 h-8" />
      </a>
    </div>

    <div id="heal" class="relative z-50 flex bg-zinc-900">
      <div class="flex flex-col md:flex-row max-w-7xl m-auto px-10 py-16 gap-6">
        <!-- COLUMN 1 -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col">
            <span>
              <h3 class="text-lg font-bold text-white mt-4 mb-2">1. Don't touch the tattoo (yes, even if you're curious)</h3>
              <p>Dirty hands and fresh tattoos are not friends. Wear loose clothing, don't keep touching the area, and leave the dressing on for as long as your artist told you.</p>

              <h3 class="text-lg font-bold text-white mt-4 mb-2">2. Always clean hands</h3>
              <p>Wash your hands every time you care for it. If you are wearing second skin, wet it with lukewarm water and remove it gently, not in one go like a wax strip.</p>

              <h3 class="text-lg font-bold text-white mt-4 mb-2">3. Gentle cleaning, no drama</h3>
              <p>For the first 3 days, wash the area 3 times a day with lukewarm water and neutral soap. Pat it dry with kitchen paper. No rubbing, and no bathroom towel.</p>

              <h3 class="text-lg font-bold text-white mt-4 mb-2">4. Cream, but don't build a swimming pool on top</h3>
              <p>Apply a thin layer of the tattoo moisturiser your artist recommended. Just enough for the skin to breathe and heal. Before it starts to peel, while it peels and for at least two more days.</p>

              <h3 class="text-lg font-bold text-white mt-4 mb-2">5. Every skin has its own pace</h3>
              <p>Some heal in record time, others need longer. The important thing: listen to your body. If it feels tight, moisturise a little more. If the skin looks saturated, give it a break.</p>

              <h3 class="text-lg font-bold text-white mt-4 mb-2">6. Don't scratch, don't pick</h3>
              <p>Even if it feels good. Don't do it. Scabs and flakes have to fall off on their own. Picking them = ruining the design.</p>
            </span>
          </div>
        </div>

        <!-- COLUMN 2 -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col">
            <h3 class="text-lg font-bold text-white mt-4 mb-2">7. No sun, beach, pool or sauna</h3>
            <p>For at least two weeks. The tattoo has to stay dry and protected. If you let the sun get to it, you will regret it (and so will we).</p>

            <h3 class="text-lg font-bold text-white mt-4 mb-2">8. Exercise, only if you have the OK</h3>
            <p>Sweat is not the best ally of healing skin. If your artist hasn't cleared you to train, wait until you have recovered.</p>

            <h3 class="text-lg font-bold text-white mt-4 mb-2">9. Always look after your skin</h3>
            <p>Once it has healed, keep moisturising with your favourite cream and protect it from the sun. That way your tattoo will look good not just this summer, but in 10 years' time.</p>

            <h3 class="text-lg font-bold text-white mt-4 mb-2">10. If something looks wrong, tell us</h3>
            <p>Strong redness, swelling or discharge = write to us. Better safe than sorry.</p>

            <p class="mt-4 font-semibold">Surface healing takes between 3 and 5 weeks. Give it time and care, and the result will be beautiful.</p>

            <h3 class="text-lg font-bold text-white mt-6 mb-2">And now, one last thing:</h3>
            <p>If you enjoyed the experience, <a
                href="https://www.google.com/maps/place/Ondo+Tattoo+Barcelona/@41.3709918,2.1465088,1723m/data=!3m1!1e3!4m8!3m7!1s0x12a4a27758e88cab:0x88679085114a4592!8m2!3d41.3709918!4d2.1490837!9m1!1b1!16s%2Fg%2F11b6r09k6b?entry=ttu&g_ep=EgoyMDI1MTAxMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank">leave us a review</a>, it's free. No need to write poetry: a couple of honest lines are worth gold… and if you want to add a photo of your tattoo or the studio, even better.</p>

            <p>That helps us keep tattooing nice people like you… and your friends will be happily jealous when they see how good yours looks. 😉</p>

            <p class="mt-4 font-semibold">Thank you for trusting us. Your skin and we are grateful. 🖤</p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CircleChevronDown } from 'lucide-vue-next';
</script>
