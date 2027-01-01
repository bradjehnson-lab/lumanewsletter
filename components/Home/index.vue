<template>
    <div class="min-h-screen bg-[#17151f] text-white">
        <div class="max-w-[680px] mx-auto px-6 pt-14 pb-10">

            <!-- Hero banner: an original design, not a copy of Luma's event graphic -->
            <div class="relative overflow-hidden rounded-2xl bg-black border border-white/10 aspect-[16/10] flex flex-col justify-between p-7 mb-8">
                <svg class="absolute -right-10 -bottom-16 opacity-90" width="260" height="260" viewBox="0 0 260 260" fill="none">
                    <circle cx="130" cy="130" r="40" stroke="#F5D90A" stroke-width="10" fill="none" />
                    <circle cx="130" cy="130" r="65" stroke="#F5D90A" stroke-width="10" fill="none" stroke-dasharray="4 10" />
                    <circle cx="130" cy="130" r="90" stroke="#F5D90A" stroke-width="10" fill="none" />
                    <circle cx="130" cy="130" r="115" stroke="#F5D90A" stroke-width="8" fill="none" stroke-dasharray="6 14" />
                </svg>

                <div class="flex items-center gap-2 text-[12px] text-gray-400 flex-wrap relative z-10">
                    <span v-for="(h, i) in hostedBy" :key="h">
                        {{ h }}<span v-if="i < hostedBy.length - 1" class="mx-1 text-gray-600">×</span>
                    </span>
                </div>

                <div class="relative z-10">
                    <p class="uppercase tracking-[3px] text-[11px] text-gray-400 mb-2">{{ eventDate }}</p>
                    <h1 class="text-[30px] md:text-[40px] leading-[1.05] font-bold">Canton Liquidity<br />Evening: Lisbon</h1>
                </div>
            </div>

            <p class="text-gray-400 text-[13px] mb-1">{{ eventDate }} &middot; {{ eventTime }}</p>
            <p class="text-gray-400 text-[13px] mb-8">{{ venueName }}, {{ venueCity }}</p>

            <h2 class="text-[22px] md:text-[26px] font-semibold mb-3">Can't make it in person?</h2>
            <p class="text-gray-300 text-[15px] leading-relaxed mb-8">
                Drop your email and number below and we'll send you a heads-up right when things kick off, plus live
                updates through the evening &mdash; so you don't have to refresh your registration page all night.
            </p>

            <div v-if="submitted" class="border border-green-500/30 bg-green-500/10 rounded-xl p-6 text-center">
                <p class="text-[18px] font-medium mb-1">You're on the list 🎉</p>
                <p class="text-gray-300 text-[14px] mb-3">
                    We'll text and email you when the event is about to start, and we sent a welcome email to
                    <span class="text-white font-medium">{{ email }}</span>.
                </p>
                <p class="text-amber-300 text-[13.5px] font-medium mb-3">
                    Don't see the welcome email in your inbox? Check your spam or junk folder and mark it as "Not spam".
                </p>
                <p v-if="assignedRaffleNumber" class="text-gray-200 text-[14px]">
                    Your 6-digit raffle number: <span class="font-mono font-semibold tracking-wider text-white">{{ assignedRaffleNumber }}</span>
                </p>
            </div>

            <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-5">

                <div>
                    <label class="block text-[13px] text-gray-400 mb-2">Email</label>
                    <input
                        v-model="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        class="w-full bg-[#211f2b] border border-white/10 rounded-lg px-4 py-3 text-[15px] outline-none focus:border-white/30 transition"
                    />
                </div>

                <div>
                    <label class="block text-[13px] text-gray-400 mb-2">Phone number</label>
                    <div class="flex gap-2 relative">

                        <!-- country / dial code dropdown -->
                        <div class="relative" ref="dropdownRoot">
                            <button
                                type="button"
                                @click="dropdownOpen = !dropdownOpen"
                                class="flex items-center gap-2 bg-[#211f2b] border border-white/10 rounded-lg px-3 py-3 text-[15px] min-w-[110px]"
                            >
                                <span>{{ selectedCountry.flag }}</span>
                                <span class="text-gray-300">{{ selectedCountry.dial_code }}</span>
                                <span class="ml-auto text-gray-500 text-[10px]">▼</span>
                            </button>

                            <div
                                v-if="dropdownOpen"
                                class="absolute z-20 mt-2 w-[280px] max-h-[320px] overflow-y-auto bg-[#211f2b] border border-white/10 rounded-lg shadow-xl"
                            >
                                <div class="p-2 sticky top-0 bg-[#211f2b]">
                                    <input
                                        v-model="countrySearch"
                                        type="text"
                                        placeholder="Search country..."
                                        class="w-full bg-[#17151f] border border-white/10 rounded-md px-3 py-2 text-[14px] outline-none"
                                        @click.stop
                                    />
                                </div>

                                <button
                                    type="button"
                                    v-for="c in filteredCountries"
                                    :key="c.country + c.dial_code"
                                    @click="selectCountry(c)"
                                    class="w-full flex items-center gap-3 px-3 py-2 text-left text-[14px] hover:bg-white/5"
                                >
                                    <span>{{ c.flag }}</span>
                                    <span class="flex-1 truncate">{{ c.country }}</span>
                                    <span class="text-gray-400">{{ c.dial_code }}</span>
                                </button>

                                <p v-if="filteredCountries.length === 0" class="text-center text-gray-500 text-[13px] py-4">
                                    No matches
                                </p>
                            </div>
                        </div>

                        <input
                            v-model="phone"
                            type="tel"
                            required
                            placeholder="555 123 4567"
                            class="flex-1 bg-[#211f2b] border border-white/10 rounded-lg px-4 py-3 text-[15px] outline-none focus:border-white/30 transition"
                        />
                    </div>
                    <p class="text-gray-500 text-[12px] mt-2">
                        Choose your country so we dial the right code (e.g. +1 for US/Canada).
                    </p>
                </div>

                <p v-if="errorMsg" class="text-red-400 text-[13px]">{{ errorMsg }}</p>

                <button
                    type="submit"
                    :disabled="loading"
                    class="mt-2 bg-white text-black font-medium rounded-lg py-3 text-[15px] disabled:opacity-50"
                >
                    {{ loading ? 'Submitting...' : 'Notify me' }}
                </button>

                <div class="flex items-start gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-2">
                    <span class="text-[16px] leading-none">📬</span>
                    <p class="text-[12.5px] text-gray-400 leading-relaxed">
                        Once you register, we'll send your welcome email and 6-digit raffle number. Be sure to check your
                        spam or junk folder if it doesn't show up right away, and add
                        <span class="text-gray-200">updates@luma-canton.com</span> to your contacts.
                    </p>
                </div>

            </form>

            <!-- Hosted by -->
            <div class="mt-14 pt-10 border-t border-white/10">
                <p class="text-[13px] text-gray-400 mb-3">Hosted by</p>
                <p class="text-[15px]">
                    <template v-for="(h, i) in hostedBy" :key="h">
                        <span class="text-gray-200">{{ h }}</span><span v-if="i < hostedBy.length - 1" class="mx-2 text-gray-600">×</span>
                    </template>
                </p>
            </div>

            <!-- Partners -->
            <div class="mt-8">
                <p class="text-[13px] text-gray-400 mb-3">Partners</p>
                <p class="text-[14px] text-gray-300 leading-relaxed">{{ partners.join(', ') }}</p>
            </div>

            <!-- Location / map -->
            <div class="mt-10">
                <p class="text-[13px] text-gray-400 mb-3">Location</p>
                <p class="text-[15px] font-medium mb-1">{{ venueName }}</p>
                <p class="text-[13px] text-gray-400 mb-4">{{ venueAddress }}</p>

                <div class="rounded-xl overflow-hidden border border-white/10">
                    <iframe
                        :src="mapEmbedUrl"
                        width="100%"
                        height="260"
                        style="border:0;"
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

            <!-- Footer -->
            <footer class="mt-16 pt-8 border-t border-white/10 flex flex-col items-center gap-2 text-center">
                <p class="text-[13px] text-gray-400">Presented by <span class="text-gray-200">Luma Strategy</span></p>
                <p class="text-[11px] text-gray-600">Live updates for this event are powered by this page.</p>
            </footer>

        </div>
    </div>
</template>

<script setup>
// Adjust these two import paths to match where these files live in your project.
import { create } from '~/apiss/newsletter';
import { countries } from '~/apiss/countries';

// Event details — edit these to match your actual listing.
const hostedBy = ['Lunar Strategy', 'Vandergrid', 'Ekiden', 'Goldfish'];
const partners = ['Turtle', 'Creator Wire', 'onRails', 'Cantor8', 'OneSwap', 'PixelPlex'];
const eventDate = 'Friday, January 8, 2027';
const eventTime = '5:00 PM – 9:00 PM GMT+0';
const venueName = 'Lunar Strategy';
const venueCity = 'Lisboa, Portugal';
const venueAddress = 'Av. Duque de Loulé 24A, 1050-090 Lisboa, Portugal';
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(venueAddress)}&output=embed`;
const eventUrl = 'https://www.lumanewsletter.space/';

const email = ref('');
const phone = ref('');
const loading = ref(false);
const submitted = ref(false);
const errorMsg = ref('');
const assignedRaffleNumber = ref('');

const dropdownOpen = ref(false);
const countrySearch = ref('');
const dropdownRoot = ref(null);

// Default to US — change to whichever default makes sense for your audience.
const defaultCountry = countries.find(c => c.dial_code === '+1') || countries[0];
const selectedCountry = ref(defaultCountry);

const filteredCountries = computed(() => {
    const term = countrySearch.value.toLowerCase().trim();
    if (!term) return countries;
    return countries.filter(c =>
        c.country.toLowerCase().includes(term) || c.dial_code.includes(term)
    );
});

function generateSixDigitRaffleNumber() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const array = new Uint32Array(1);
        crypto.getRandomValues(array);
        return String(array[0] % 1000000).padStart(6, '0');
    }
    return String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
}

function selectCountry(c) {
    selectedCountry.value = c;
    dropdownOpen.value = false;
    countrySearch.value = '';
}

function handleClickOutside(e) {
    if (dropdownRoot.value && !dropdownRoot.value.contains(e.target)) {
        dropdownOpen.value = false;
    }
}

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));

async function handleSubmit() {
    errorMsg.value = '';
    loading.value = true;

    const raffleNumber = generateSixDigitRaffleNumber();

    try {
        await create({
            email: email.value,
            phone: phone.value.trim(),
            dialCode: selectedCountry.value.dial_code,
            country: selectedCountry.value.country,
            countryFlag: selectedCountry.value.flag,
            raffleNumber
        });

        await $fetch('/api/email/auth/send-welcome', {
            method: 'POST',
            body: {
                email: email.value,
                raffleNumber,
                phone: `${selectedCountry.value.dial_code} ${phone.value.trim()}`,
                country: selectedCountry.value.country,
                eventName: 'Canton Liquidity Evening: Lisbon',
                eventDate,
                eventTime,
                venueName,
                venueAddress,
                eventUrl
            }
        });

        assignedRaffleNumber.value = raffleNumber;
        submitted.value = true;
    } catch (error) {
        errorMsg.value = error?.data?.message || error?.message || 'Something went wrong. Please try again.';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
</style>