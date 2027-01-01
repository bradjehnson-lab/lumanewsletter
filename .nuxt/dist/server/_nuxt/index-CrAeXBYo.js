import { ref, computed, onUnmounted, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderStyle, ssrRenderComponent } from "vue/server-renderer";
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { c as useHead } from "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "ufo";
import "radix3";
import "defu";
import "klona";
import "devalue";
const firebaseConfig = {
  apiKey: "AIzaSyCHZsGQ3J2mAvS4X3VF3p6pVWA8IFtLf4U",
  authDomain: "storeadmin-24cf9.firebaseapp.com",
  projectId: "storeadmin-24cf9",
  storageBucket: "storeadmin-24cf9.firebasestorage.app",
  messagingSenderId: "864945495695",
  appId: "1:864945495695:web:15b078a9360de3897a1afa"
};
const app = initializeApp(firebaseConfig);
getFirestore(app);
let countries = [
  {
    "country": "Aruba",
    "flag": "🇦🇼",
    "dial_code": "+297"
  },
  {
    "country": "Afghanistan",
    "flag": "🇦🇫",
    "dial_code": "+93"
  },
  {
    "country": "Angola",
    "flag": "🇦🇴",
    "dial_code": "+244"
  },
  {
    "country": "Albania",
    "flag": "🇦🇱",
    "dial_code": "+355"
  },
  {
    "country": "Andorra",
    "flag": "🇦🇩",
    "dial_code": "+376"
  },
  {
    "country": "United Arab Emirates",
    "flag": "🇦🇪",
    "dial_code": "+971"
  },
  {
    "country": "Argentina",
    "flag": "🇦🇷",
    "dial_code": "+54"
  },
  {
    "country": "Armenia",
    "flag": "🇦🇲",
    "dial_code": "+374"
  },
  {
    "country": "American Samoa",
    "flag": "🇦🇸",
    "dial_code": "+1-684"
  },
  {
    "country": "Antarctica",
    "flag": "🇦🇶",
    "dial_code": "+672"
  },
  {
    "country": "Australia",
    "flag": "🇦🇺",
    "dial_code": "+61"
  },
  {
    "country": "Austria",
    "flag": "🇦🇹",
    "dial_code": "+43"
  },
  {
    "country": "Azerbaijan",
    "flag": "🇦🇿",
    "dial_code": "+994"
  },
  {
    "country": "Burundi",
    "flag": "🇧🇮",
    "dial_code": "+257"
  },
  {
    "country": "Belgium",
    "flag": "🇧🇪",
    "dial_code": "+32"
  },
  {
    "country": "Benin",
    "flag": "🇧🇯",
    "dial_code": "+229"
  },
  {
    "country": "Burkina Faso",
    "flag": "🇧🇫",
    "dial_code": "+226"
  },
  {
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "dial_code": "+880"
  },
  {
    "country": "Bulgaria",
    "flag": "🇧🇬",
    "dial_code": "+359"
  },
  {
    "country": "Bahrain",
    "flag": "🇧🇭",
    "dial_code": "+973"
  },
  {
    "country": "Bahamas",
    "flag": "🇧🇸",
    "dial_code": "+1-242"
  },
  {
    "country": "Bosnia and Herzegovina",
    "flag": "🇧🇦",
    "dial_code": "+387"
  },
  {
    "country": "Belarus",
    "flag": "🇧🇾",
    "dial_code": "+375"
  },
  {
    "country": "Belize",
    "flag": "🇧🇿",
    "dial_code": "+501"
  },
  {
    "country": "Bermuda",
    "flag": "🇧🇲",
    "dial_code": "+1-441"
  },
  {
    "country": "Bolivia",
    "flag": "🇧🇴",
    "dial_code": "+591"
  },
  {
    "country": "Brazil",
    "flag": "🇧🇷",
    "dial_code": "+55"
  },
  {
    "country": "Barbados",
    "flag": "🇧🇧",
    "dial_code": "+1-246"
  },
  {
    "country": "Brunei Darussalam",
    "flag": "🇧🇳",
    "dial_code": "+673"
  },
  {
    "country": "Bhutan",
    "flag": "🇧🇹",
    "dial_code": "+975"
  },
  {
    "country": "Botswana",
    "flag": "🇧🇼",
    "dial_code": "+267"
  },
  {
    "country": "Central African Republic",
    "flag": "🇨🇫",
    "dial_code": "+236"
  },
  {
    "country": "Canada",
    "flag": "🇨🇦",
    "dial_code": "+1"
  },
  {
    "country": "Cocos (Keeling) Islands",
    "flag": "🇨🇨",
    "dial_code": "+61"
  },
  {
    "country": "Switzerland",
    "flag": "🇨🇭",
    "dial_code": "+41"
  },
  {
    "country": "Chile",
    "flag": "🇨🇱",
    "dial_code": "+56"
  },
  {
    "country": "China",
    "flag": "🇨🇳",
    "dial_code": "+86"
  },
  {
    "country": "Côte d'Ivoire",
    "flag": "🇨🇮",
    "dial_code": "+225"
  },
  {
    "country": "Cameroon",
    "flag": "🇨🇲",
    "dial_code": "+237"
  },
  {
    "country": "Congo",
    "flag": "🇨🇬",
    "dial_code": "+242"
  },
  {
    "country": "Colombia",
    "flag": "🇨🇴",
    "dial_code": "+57"
  },
  {
    "country": "Comoros",
    "flag": "🇰🇲",
    "dial_code": "+269"
  },
  {
    "country": "Cabo Verde",
    "flag": "🇨🇻",
    "dial_code": "+238"
  },
  {
    "country": "Costa Rica",
    "flag": "🇨🇷",
    "dial_code": "+506"
  },
  {
    "country": "Cuba",
    "flag": "🇨🇺",
    "dial_code": "+53"
  },
  {
    "country": "Cyprus",
    "flag": "🇨🇾",
    "dial_code": "+357"
  },
  {
    "country": "Czechia",
    "flag": "🇨🇿",
    "dial_code": "+420"
  },
  {
    "country": "Germany",
    "flag": "🇩🇪",
    "dial_code": "+49"
  },
  {
    "country": "Djibouti",
    "flag": "🇩🇯",
    "dial_code": "+253"
  },
  {
    "country": "Dominica",
    "flag": "🇩🇲",
    "dial_code": "+1-767"
  },
  {
    "country": "Denmark",
    "flag": "🇩🇰",
    "dial_code": "+45"
  },
  {
    "country": "Dominican Republic",
    "flag": "🇩🇴",
    "dial_code": "+1-809"
  },
  {
    "country": "Algeria",
    "flag": "🇩🇿",
    "dial_code": "+213"
  },
  {
    "country": "Ecuador",
    "flag": "🇪🇨",
    "dial_code": "+593"
  },
  {
    "country": "Egypt",
    "flag": "🇪🇬",
    "dial_code": "+20"
  },
  {
    "country": "Eritrea",
    "flag": "🇪🇷",
    "dial_code": "+291"
  },
  {
    "country": "Spain",
    "flag": "🇪🇸",
    "dial_code": "+34"
  },
  {
    "country": "Estonia",
    "flag": "🇪🇪",
    "dial_code": "+372"
  },
  {
    "country": "Ethiopia",
    "flag": "🇪🇹",
    "dial_code": "+251"
  },
  {
    "country": "Finland",
    "flag": "🇫🇮",
    "dial_code": "+358"
  },
  {
    "country": "Fiji",
    "flag": "🇫🇯",
    "dial_code": "+679"
  },
  {
    "country": "Falkland Islands (Malvinas)",
    "flag": "🇫🇰",
    "dial_code": "+500"
  },
  {
    "country": "France",
    "flag": "🇫🇷",
    "dial_code": "+33"
  },
  {
    "country": "Faroe Islands",
    "flag": "🇫🇴",
    "dial_code": "+298"
  },
  {
    "country": "Gabon",
    "flag": "🇬🇦",
    "dial_code": "+241"
  },
  {
    "country": "United Kingdom",
    "flag": "🇬🇧",
    "dial_code": "+44"
  },
  {
    "country": "Georgia",
    "flag": "🇬🇪",
    "dial_code": "+995"
  },
  {
    "country": "Guernsey",
    "flag": "🇬🇬",
    "dial_code": "+44"
  },
  {
    "country": "Ghana",
    "flag": "🇬🇭",
    "dial_code": "+233"
  },
  {
    "country": "Gibraltar",
    "flag": "🇬🇮",
    "dial_code": "+350"
  },
  {
    "country": "Guinea",
    "flag": "🇬🇳",
    "dial_code": "+224"
  },
  {
    "country": "Guadeloupe",
    "flag": "🇬🇵",
    "dial_code": "+590"
  },
  {
    "country": "Gambia",
    "flag": "🇬🇲",
    "dial_code": "+220"
  },
  {
    "country": "Guinea-Bissau",
    "flag": "🇬🇼",
    "dial_code": "+245"
  },
  {
    "country": "Equatorial Guinea",
    "flag": "🇬🇶",
    "dial_code": "+240"
  },
  {
    "country": "Greece",
    "flag": "🇬🇷",
    "dial_code": "+30"
  },
  {
    "country": "Grenada",
    "flag": "🇬🇩",
    "dial_code": "+1-473"
  },
  {
    "country": "Greenland",
    "flag": "🇬🇱",
    "dial_code": "+299"
  },
  {
    "country": "Guatemala",
    "flag": "🇬🇹",
    "dial_code": "+502"
  },
  {
    "country": "French Guiana",
    "flag": "🇬🇫",
    "dial_code": "+594"
  },
  {
    "country": "Guam",
    "flag": "🇬🇺",
    "dial_code": "+1-671"
  },
  {
    "country": "Guyana",
    "flag": "🇬🇾",
    "dial_code": "+592"
  },
  {
    "country": "Hong Kong",
    "flag": "🇭🇰",
    "dial_code": "+852"
  },
  {
    "country": "Heard Island and McDonald Islands",
    "flag": "🇭🇲",
    "dial_code": ""
  },
  {
    "country": "Honduras",
    "flag": "🇭🇳",
    "dial_code": "+504"
  },
  {
    "country": "Croatia",
    "flag": "🇭🇷",
    "dial_code": "+385"
  },
  {
    "country": "Haiti",
    "flag": "🇭🇹",
    "dial_code": "+509"
  },
  {
    "country": "Hungary",
    "flag": "🇭🇺",
    "dial_code": "+36"
  },
  {
    "country": "Indonesia",
    "flag": "🇮🇩",
    "dial_code": "+62"
  },
  {
    "country": "Isle of Man",
    "flag": "🇮🇲",
    "dial_code": "+44"
  },
  {
    "country": "India",
    "flag": "🇮🇳",
    "dial_code": "+91"
  },
  {
    "country": "British Indian Ocean Territory",
    "flag": "🇮🇴",
    "dial_code": "+246"
  },
  {
    "country": "Ireland",
    "flag": "🇮🇪",
    "dial_code": "+353"
  },
  {
    "country": "Iran",
    "flag": "🇮🇷",
    "dial_code": "+98"
  },
  {
    "country": "Iraq",
    "flag": "🇮🇶",
    "dial_code": "+964"
  },
  {
    "country": "Iceland",
    "flag": "🇮🇸",
    "dial_code": "+354"
  },
  {
    "country": "Israel",
    "flag": "🇮🇱",
    "dial_code": "+972"
  },
  {
    "country": "Italy",
    "flag": "🇮🇹",
    "dial_code": "+39"
  },
  {
    "country": "Jamaica",
    "flag": "🇯🇲",
    "dial_code": "+1-876"
  },
  {
    "country": "Jersey",
    "flag": "🇯🇪",
    "dial_code": "+44"
  },
  {
    "country": "Jordan",
    "flag": "🇯🇴",
    "dial_code": "+962"
  },
  {
    "country": "Japan",
    "flag": "🇯🇵",
    "dial_code": "+81"
  },
  {
    "country": "Kazakhstan",
    "flag": "🇰🇿",
    "dial_code": "+7"
  },
  {
    "country": "Kenya",
    "flag": "🇰🇪",
    "dial_code": "+254"
  },
  {
    "country": "Kyrgyzstan",
    "flag": "🇰🇬",
    "dial_code": "+996"
  },
  {
    "country": "Cambodia",
    "flag": "🇰🇭",
    "dial_code": "+855"
  },
  {
    "country": "Kiribati",
    "flag": "🇰🇮",
    "dial_code": "+686"
  },
  {
    "country": "South Korea",
    "flag": "🇰🇷",
    "dial_code": "+82"
  },
  {
    "country": "Kuwait",
    "flag": "🇰🇼",
    "dial_code": "+965"
  },
  {
    "country": "Lebanon",
    "flag": "🇱🇧",
    "dial_code": "+961"
  },
  {
    "country": "Liberia",
    "flag": "🇱🇷",
    "dial_code": "+231"
  },
  {
    "country": "Libya",
    "flag": "🇱🇾",
    "dial_code": "+218"
  },
  {
    "country": "Liechtenstein",
    "flag": "🇱🇮",
    "dial_code": "+423"
  },
  {
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "dial_code": "+94"
  },
  {
    "country": "Lesotho",
    "flag": "🇱🇸",
    "dial_code": "+266"
  },
  {
    "country": "Lithuania",
    "flag": "🇱🇹",
    "dial_code": "+370"
  },
  {
    "country": "Luxembourg",
    "flag": "🇱🇺",
    "dial_code": "+352"
  },
  {
    "country": "Latvia",
    "flag": "🇱🇻",
    "dial_code": "+371"
  },
  {
    "country": "Macao",
    "flag": "🇲🇴",
    "dial_code": "+853"
  },
  {
    "country": "Morocco",
    "flag": "🇲🇦",
    "dial_code": "+212"
  },
  {
    "country": "Monaco",
    "flag": "🇲🇨",
    "dial_code": "+377"
  },
  {
    "country": "Moldova, Republic of",
    "flag": "🇲🇩",
    "dial_code": "+373"
  },
  {
    "country": "Madagascar",
    "flag": "🇲🇬",
    "dial_code": "+261"
  },
  {
    "country": "Maldives",
    "flag": "🇲🇻",
    "dial_code": "+960"
  },
  {
    "country": "Mexico",
    "flag": "🇲🇽",
    "dial_code": "+52"
  },
  {
    "country": "Marshall Islands",
    "flag": "🇲🇭",
    "dial_code": "+692"
  },
  {
    "country": "North Macedonia",
    "flag": "🇲🇰",
    "dial_code": "+389"
  },
  {
    "country": "Mali",
    "flag": "🇲🇱",
    "dial_code": "+223"
  },
  {
    "country": "Malta",
    "flag": "🇲🇹",
    "dial_code": "+356"
  },
  {
    "country": "Myanmar",
    "flag": "🇲🇲",
    "dial_code": "+95"
  },
  {
    "country": "Montenegro",
    "flag": "🇲🇪",
    "dial_code": "+382"
  },
  {
    "country": "Mongolia",
    "flag": "🇲🇳",
    "dial_code": "+976"
  },
  {
    "country": "Northern Mariana Islands",
    "flag": "🇲🇵",
    "dial_code": "+1-670"
  },
  {
    "country": "Mozambique",
    "flag": "🇲🇿",
    "dial_code": "+258"
  },
  {
    "country": "Mauritania",
    "flag": "🇲🇷",
    "dial_code": "+222"
  },
  {
    "country": "Montserrat",
    "flag": "🇲🇸",
    "dial_code": "+1-664"
  },
  {
    "country": "Martinique",
    "flag": "🇲🇶",
    "dial_code": "+596"
  },
  {
    "country": "Mauritius",
    "flag": "🇲🇺",
    "dial_code": "+230"
  },
  {
    "country": "Malawi",
    "flag": "🇲🇼",
    "dial_code": "+265"
  },
  {
    "country": "Malaysia",
    "flag": "🇲🇾",
    "dial_code": "+60"
  },
  {
    "country": "Mayotte",
    "flag": "🇾🇹",
    "dial_code": "+262"
  },
  {
    "country": "Namibia",
    "flag": "🇳🇦",
    "dial_code": "+264"
  },
  {
    "country": "New Caledonia",
    "flag": "🇳🇨",
    "dial_code": "+687"
  },
  {
    "country": "Niger",
    "flag": "🇳🇪",
    "dial_code": "+227"
  },
  {
    "country": "Norfolk Island",
    "flag": "🇳🇫",
    "dial_code": "+672"
  },
  {
    "country": "Nigeria",
    "flag": "🇳🇬",
    "dial_code": "+234"
  },
  {
    "country": "Nicaragua",
    "flag": "🇳🇮",
    "dial_code": "+505"
  },
  {
    "country": "Niue",
    "flag": "🇳🇺",
    "dial_code": "+683"
  },
  {
    "country": "Netherlands",
    "flag": "🇳🇱",
    "dial_code": "+31"
  },
  {
    "country": "Norway",
    "flag": "🇳🇴",
    "dial_code": "+47"
  },
  {
    "country": "Nepal",
    "flag": "🇳🇵",
    "dial_code": "+977"
  },
  {
    "country": "Nauru",
    "flag": "🇳🇷",
    "dial_code": "+674"
  },
  {
    "country": "New Zealand",
    "flag": "🇳🇿",
    "dial_code": "+64"
  },
  {
    "country": "Oman",
    "flag": "🇴🇲",
    "dial_code": "+968"
  },
  {
    "country": "Pakistan",
    "flag": "🇵🇰",
    "dial_code": "+92"
  },
  {
    "country": "Panama",
    "flag": "🇵🇦",
    "dial_code": "+507"
  },
  {
    "country": "Pitcairn",
    "flag": "🇵🇳",
    "dial_code": ""
  },
  {
    "country": "Peru",
    "flag": "🇵🇪",
    "dial_code": "+51"
  },
  {
    "country": "Philippines",
    "flag": "🇵🇭",
    "dial_code": "+63"
  },
  {
    "country": "Palau",
    "flag": "🇵🇼",
    "dial_code": "+680"
  },
  {
    "country": "Papua New Guinea",
    "flag": "🇵🇬",
    "dial_code": "+675"
  },
  {
    "country": "Poland",
    "flag": "🇵🇱",
    "dial_code": "+48"
  },
  {
    "country": "Puerto Rico",
    "flag": "🇵🇷",
    "dial_code": "+1-787"
  },
  {
    "country": "North Korea",
    "flag": "🇰🇵",
    "dial_code": "+850"
  },
  {
    "country": "Portugal",
    "flag": "🇵🇹",
    "dial_code": "+351"
  },
  {
    "country": "Paraguay",
    "flag": "🇵🇾",
    "dial_code": "+595"
  },
  {
    "country": "Palestine",
    "flag": "🇵🇸",
    "dial_code": "+970"
  },
  {
    "country": "French Polynesia",
    "flag": "🇵🇫",
    "dial_code": "+689"
  },
  {
    "country": "Qatar",
    "flag": "🇶🇦",
    "dial_code": "+974"
  },
  {
    "country": "Réunion",
    "flag": "🇷🇪",
    "dial_code": "+262"
  },
  {
    "country": "Romania",
    "flag": "🇷🇴",
    "dial_code": "+40"
  },
  {
    "country": "Russian Federation",
    "flag": "🇷🇺",
    "dial_code": "+7"
  },
  {
    "country": "Rwanda",
    "flag": "🇷🇼",
    "dial_code": "+250"
  },
  {
    "country": "Saudi Arabia",
    "flag": "🇸🇦",
    "dial_code": "+966"
  },
  {
    "country": "Sudan",
    "flag": "🇸🇩",
    "dial_code": "+249"
  },
  {
    "country": "Senegal",
    "flag": "🇸🇳",
    "dial_code": "+221"
  },
  {
    "country": "Singapore",
    "flag": "🇸🇬",
    "dial_code": "+65"
  },
  {
    "country": "Sierra Leone",
    "flag": "🇸🇱",
    "dial_code": "+232"
  },
  {
    "country": "El Salvador",
    "flag": "🇸🇻",
    "dial_code": "+503"
  },
  {
    "country": "San Marino",
    "flag": "🇸🇲",
    "dial_code": "+378"
  },
  {
    "country": "Somalia",
    "flag": "🇸🇴",
    "dial_code": "+252"
  },
  {
    "country": "Serbia",
    "flag": "🇷🇸",
    "dial_code": "+381"
  },
  {
    "country": "South Sudan",
    "flag": "🇸🇸",
    "dial_code": "+211"
  },
  {
    "country": "Sao Tome and Principe",
    "flag": "🇸🇹",
    "dial_code": "+239"
  },
  {
    "country": "Suriname",
    "flag": "🇸🇷",
    "dial_code": "+597"
  },
  {
    "country": "Slovakia",
    "flag": "🇸🇰",
    "dial_code": "+421"
  },
  {
    "country": "Slovenia",
    "flag": "🇸🇮",
    "dial_code": "+386"
  },
  {
    "country": "Sweden",
    "flag": "🇸🇪",
    "dial_code": "+46"
  },
  {
    "country": "Eswatini",
    "flag": "🇸🇿",
    "dial_code": "+268"
  },
  {
    "country": "Seychelles",
    "flag": "🇸🇨",
    "dial_code": "+248"
  },
  {
    "country": "Syrian Arab Republic",
    "flag": "🇸🇾",
    "dial_code": "+963"
  },
  {
    "country": "Turks and Caicos Islands",
    "flag": "🇹🇨",
    "dial_code": "+1-649"
  },
  {
    "country": "Chad",
    "flag": "🇹🇩",
    "dial_code": "+235"
  },
  {
    "country": "Togo",
    "flag": "🇹🇬",
    "dial_code": "+228"
  },
  {
    "country": "Thailand",
    "flag": "🇹🇭",
    "dial_code": "+66"
  },
  {
    "country": "Tajikistan",
    "flag": "🇹🇯",
    "dial_code": "+992"
  },
  {
    "country": "Tokelau",
    "flag": "🇹🇰",
    "dial_code": "+690"
  },
  {
    "country": "Turkmenistan",
    "flag": "🇹🇲",
    "dial_code": "+993"
  },
  {
    "country": "Timor-Leste",
    "flag": "🇹🇱",
    "dial_code": "+670"
  },
  {
    "country": "Tonga",
    "flag": "🇹🇴",
    "dial_code": "+676"
  },
  {
    "country": "Trinidad and Tobago",
    "flag": "🇹🇹",
    "dial_code": "+1-868"
  },
  {
    "country": "Tunisia",
    "flag": "🇹🇳",
    "dial_code": "+216"
  },
  {
    "country": "Turkey",
    "flag": "🇹🇷",
    "dial_code": "+90"
  },
  {
    "country": "Tuvalu",
    "flag": "🇹🇻",
    "dial_code": "+688"
  },
  {
    "country": "Tanzania, United Republic of",
    "flag": "🇹🇿",
    "dial_code": "+255"
  },
  {
    "country": "Uganda",
    "flag": "🇺🇬",
    "dial_code": "+256"
  },
  {
    "country": "Ukraine",
    "flag": "🇺🇦",
    "dial_code": "+380"
  },
  {
    "country": "Uruguay",
    "flag": "🇺🇾",
    "dial_code": "+598"
  },
  {
    "country": "United States",
    "flag": "🇺🇸",
    "dial_code": "+1"
  },
  {
    "country": "Uzbekistan",
    "flag": "🇺🇿",
    "dial_code": "+998"
  },
  {
    "country": "Vatican City State",
    "flag": "🇻🇦",
    "dial_code": "+379"
  },
  {
    "country": "Venezuela",
    "flag": "🇻🇪",
    "dial_code": "+58"
  },
  {
    "country": "Virgin Islands, British",
    "flag": "🇻🇬",
    "dial_code": ""
  },
  {
    "country": "Virgin Islands, U.S.",
    "flag": "🇻🇮",
    "dial_code": "+1-340"
  },
  {
    "country": "Viet Nam",
    "flag": "🇻🇳",
    "dial_code": "+84"
  },
  {
    "country": "Vanuatu",
    "flag": "🇻🇺",
    "dial_code": "+678"
  },
  {
    "country": "Wallis and Futuna",
    "flag": "🇼🇫",
    "dial_code": ""
  },
  {
    "country": "Samoa",
    "flag": "🇼🇸",
    "dial_code": "+685"
  },
  {
    "country": "Yemen",
    "flag": "🇾🇪",
    "dial_code": "+967"
  },
  {
    "country": "South Africa",
    "flag": "🇿🇦",
    "dial_code": "+27"
  },
  {
    "country": "Zambia",
    "flag": "🇿🇲",
    "dial_code": "+260"
  },
  {
    "country": "Zimbabwe",
    "flag": "🇿🇼",
    "dial_code": "+263"
  }
];
countries = countries.sort(
  (a, b) => a.country.localeCompare(b.country)
);
const eventDate = "Friday, January 8, 2027";
const eventTime = "5:00 PM – 9:00 PM GMT+0";
const venueName = "Lunar Strategy";
const venueCity = "Lisboa, Portugal";
const venueAddress = "Av. Duque de Loulé 24A, 1050-090 Lisboa, Portugal";
const _sfc_main$1 = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const hostedBy = ["Lunar Strategy", "Vandergrid", "Ekiden", "Goldfish"];
    const partners = ["Turtle", "Creator Wire", "onRails", "Cantor8", "OneSwap", "PixelPlex"];
    const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(venueAddress)}&output=embed`;
    const email = ref("");
    const phone = ref("");
    const loading = ref(false);
    const submitted = ref(false);
    const errorMsg = ref("");
    const assignedRaffleNumber = ref("");
    const dropdownOpen = ref(false);
    const countrySearch = ref("");
    const dropdownRoot = ref(null);
    const defaultCountry = countries.find((c) => c.dial_code === "+1") || countries[0];
    const selectedCountry = ref(defaultCountry);
    const filteredCountries = computed(() => {
      const term = countrySearch.value.toLowerCase().trim();
      if (!term)
        return countries;
      return countries.filter(
        (c) => c.country.toLowerCase().includes(term) || c.dial_code.includes(term)
      );
    });
    function handleClickOutside(e) {
      if (dropdownRoot.value && !dropdownRoot.value.contains(e.target)) {
        dropdownOpen.value = false;
      }
    }
    onUnmounted(() => (void 0).removeEventListener("click", handleClickOutside));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#17151f] text-white" }, _attrs))}><div class="max-w-[680px] mx-auto px-6 pt-14 pb-10"><div class="relative overflow-hidden rounded-2xl bg-black border border-white/10 aspect-[16/10] flex flex-col justify-between p-7 mb-8"><svg class="absolute -right-10 -bottom-16 opacity-90" width="260" height="260" viewBox="0 0 260 260" fill="none"><circle cx="130" cy="130" r="40" stroke="#F5D90A" stroke-width="10" fill="none"></circle><circle cx="130" cy="130" r="65" stroke="#F5D90A" stroke-width="10" fill="none" stroke-dasharray="4 10"></circle><circle cx="130" cy="130" r="90" stroke="#F5D90A" stroke-width="10" fill="none"></circle><circle cx="130" cy="130" r="115" stroke="#F5D90A" stroke-width="8" fill="none" stroke-dasharray="6 14"></circle></svg><div class="flex items-center gap-2 text-[12px] text-gray-400 flex-wrap relative z-10"><!--[-->`);
      ssrRenderList(hostedBy, (h, i) => {
        _push(`<span>${ssrInterpolate(h)}`);
        if (i < hostedBy.length - 1) {
          _push(`<span class="mx-1 text-gray-600">×</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span>`);
      });
      _push(`<!--]--></div><div class="relative z-10"><p class="uppercase tracking-[3px] text-[11px] text-gray-400 mb-2">${ssrInterpolate(eventDate)}</p><h1 class="text-[30px] md:text-[40px] leading-[1.05] font-bold">Canton Liquidity<br>Evening: Lisbon</h1></div></div><p class="text-gray-400 text-[13px] mb-1">${ssrInterpolate(eventDate)} · ${ssrInterpolate(eventTime)}</p><p class="text-gray-400 text-[13px] mb-8">${ssrInterpolate(venueName)}, ${ssrInterpolate(venueCity)}</p><h2 class="text-[22px] md:text-[26px] font-semibold mb-3">Can&#39;t make it in person?</h2><p class="text-gray-300 text-[15px] leading-relaxed mb-8"> Drop your email and number below and we&#39;ll send you a heads-up right when things kick off, plus live updates through the evening — so you don&#39;t have to refresh your registration page all night. </p>`);
      if (unref(submitted)) {
        _push(`<div class="border border-green-500/30 bg-green-500/10 rounded-xl p-6 text-center"><p class="text-[18px] font-medium mb-1">You&#39;re on the list 🎉</p><p class="text-gray-300 text-[14px] mb-3"> We&#39;ll text and email you when the event is about to start, and we sent a welcome email to <span class="text-white font-medium">${ssrInterpolate(unref(email))}</span>. </p><p class="text-amber-300 text-[13.5px] font-medium mb-3"> Don&#39;t see the welcome email in your inbox? Check your spam or junk folder and mark it as &quot;Not spam&quot;. </p>`);
        if (unref(assignedRaffleNumber)) {
          _push(`<p class="text-gray-200 text-[14px]"> Your 6-digit raffle number: <span class="font-mono font-semibold tracking-wider text-white">${ssrInterpolate(unref(assignedRaffleNumber))}</span></p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<form class="flex flex-col gap-5"><div><label class="block text-[13px] text-gray-400 mb-2">Email</label><input${ssrRenderAttr("value", unref(email))} type="email" required placeholder="you@example.com" class="w-full bg-[#211f2b] border border-white/10 rounded-lg px-4 py-3 text-[15px] outline-none focus:border-white/30 transition"></div><div><label class="block text-[13px] text-gray-400 mb-2">Phone number</label><div class="flex gap-2 relative"><div class="relative"><button type="button" class="flex items-center gap-2 bg-[#211f2b] border border-white/10 rounded-lg px-3 py-3 text-[15px] min-w-[110px]"><span>${ssrInterpolate(unref(selectedCountry).flag)}</span><span class="text-gray-300">${ssrInterpolate(unref(selectedCountry).dial_code)}</span><span class="ml-auto text-gray-500 text-[10px]">▼</span></button>`);
        if (unref(dropdownOpen)) {
          _push(`<div class="absolute z-20 mt-2 w-[280px] max-h-[320px] overflow-y-auto bg-[#211f2b] border border-white/10 rounded-lg shadow-xl"><div class="p-2 sticky top-0 bg-[#211f2b]"><input${ssrRenderAttr("value", unref(countrySearch))} type="text" placeholder="Search country..." class="w-full bg-[#17151f] border border-white/10 rounded-md px-3 py-2 text-[14px] outline-none"></div><!--[-->`);
          ssrRenderList(unref(filteredCountries), (c) => {
            _push(`<button type="button" class="w-full flex items-center gap-3 px-3 py-2 text-left text-[14px] hover:bg-white/5"><span>${ssrInterpolate(c.flag)}</span><span class="flex-1 truncate">${ssrInterpolate(c.country)}</span><span class="text-gray-400">${ssrInterpolate(c.dial_code)}</span></button>`);
          });
          _push(`<!--]-->`);
          if (unref(filteredCountries).length === 0) {
            _push(`<p class="text-center text-gray-500 text-[13px] py-4"> No matches </p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><input${ssrRenderAttr("value", unref(phone))} type="tel" required placeholder="555 123 4567" class="flex-1 bg-[#211f2b] border border-white/10 rounded-lg px-4 py-3 text-[15px] outline-none focus:border-white/30 transition"></div><p class="text-gray-500 text-[12px] mt-2"> Choose your country so we dial the right code (e.g. +1 for US/Canada). </p></div>`);
        if (unref(errorMsg)) {
          _push(`<p class="text-red-400 text-[13px]">${ssrInterpolate(unref(errorMsg))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="mt-2 bg-white text-black font-medium rounded-lg py-3 text-[15px] disabled:opacity-50">${ssrInterpolate(unref(loading) ? "Submitting..." : "Notify me")}</button><div class="flex items-start gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-2"><span class="text-[16px] leading-none">📬</span><p class="text-[12.5px] text-gray-400 leading-relaxed"> Once you register, we&#39;ll send your welcome email and 6-digit raffle number. Be sure to check your spam or junk folder if it doesn&#39;t show up right away, and add <span class="text-gray-200">updates@luma-canton.com</span> to your contacts. </p></div></form>`);
      }
      _push(`<div class="mt-14 pt-10 border-t border-white/10"><p class="text-[13px] text-gray-400 mb-3">Hosted by</p><p class="text-[15px]"><!--[-->`);
      ssrRenderList(hostedBy, (h, i) => {
        _push(`<!--[--><span class="text-gray-200">${ssrInterpolate(h)}</span>`);
        if (i < hostedBy.length - 1) {
          _push(`<span class="mx-2 text-gray-600">×</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></p></div><div class="mt-8"><p class="text-[13px] text-gray-400 mb-3">Partners</p><p class="text-[14px] text-gray-300 leading-relaxed">${ssrInterpolate(partners.join(", "))}</p></div><div class="mt-10"><p class="text-[13px] text-gray-400 mb-3">Location</p><p class="text-[15px] font-medium mb-1">${ssrInterpolate(venueName)}</p><p class="text-[13px] text-gray-400 mb-4">${ssrInterpolate(venueAddress)}</p><div class="rounded-xl overflow-hidden border border-white/10"><iframe${ssrRenderAttr("src", mapEmbedUrl)} width="100%" height="260" style="${ssrRenderStyle({ "border": "0" })}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div><footer class="mt-16 pt-8 border-t border-white/10 flex flex-col items-center gap-2 text-center"><p class="text-[13px] text-gray-400">Presented by <span class="text-gray-200">Luma Strategy</span></p><p class="text-[11px] text-gray-600">Live updates for this event are powered by this page.</p></footer></div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Home/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Luma Newsletter - Canton Liquidity Evening: Lisbon — Friday, Jan 8, 2027",
      link: [
        { rel: "icon", type: "image/png", href: "/images/logo.png" }
      ],
      meta: [
        {
          name: "description",
          content: "Get kick-off alerts, live evening updates, and your 6-digit raffle number for Canton Liquidity Evening: Lisbon at Lunar Strategy."
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Home = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_Home, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-CrAeXBYo.js.map
