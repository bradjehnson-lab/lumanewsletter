import { useSSRContext, ref, computed, onUnmounted, mergeProps, unref } from 'file:///Users/icon/ico/lumanewsletter/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderStyle } from 'file:///Users/icon/ico/lumanewsletter/node_modules/vue/server-renderer/index.mjs';
import { getFirestore } from 'file:///Users/icon/ico/lumanewsletter/node_modules/firebase/firestore/dist/index.mjs';
import { initializeApp } from 'file:///Users/icon/ico/lumanewsletter/node_modules/firebase/app/dist/index.mjs';
import { c as useHead } from './server.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/h3/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/devalue/index.js';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ufo/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/@unhead/ssr/dist/index.mjs';
import '../runtime.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/destr/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unenv/runtime/fetch/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/hookable/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/klona/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/scule/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/defu/dist/defu.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/ohash/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/fs.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unstorage/drivers/lru-cache.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/pathe/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unhead/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/@unhead/shared/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/unctx/dist/index.mjs';
import 'file:///Users/icon/ico/lumanewsletter/node_modules/vue-router/dist/vue-router.node.mjs';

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
    "flag": "\u{1F1E6}\u{1F1FC}",
    "dial_code": "+297"
  },
  {
    "country": "Afghanistan",
    "flag": "\u{1F1E6}\u{1F1EB}",
    "dial_code": "+93"
  },
  {
    "country": "Angola",
    "flag": "\u{1F1E6}\u{1F1F4}",
    "dial_code": "+244"
  },
  {
    "country": "Albania",
    "flag": "\u{1F1E6}\u{1F1F1}",
    "dial_code": "+355"
  },
  {
    "country": "Andorra",
    "flag": "\u{1F1E6}\u{1F1E9}",
    "dial_code": "+376"
  },
  {
    "country": "United Arab Emirates",
    "flag": "\u{1F1E6}\u{1F1EA}",
    "dial_code": "+971"
  },
  {
    "country": "Argentina",
    "flag": "\u{1F1E6}\u{1F1F7}",
    "dial_code": "+54"
  },
  {
    "country": "Armenia",
    "flag": "\u{1F1E6}\u{1F1F2}",
    "dial_code": "+374"
  },
  {
    "country": "American Samoa",
    "flag": "\u{1F1E6}\u{1F1F8}",
    "dial_code": "+1-684"
  },
  {
    "country": "Antarctica",
    "flag": "\u{1F1E6}\u{1F1F6}",
    "dial_code": "+672"
  },
  {
    "country": "Australia",
    "flag": "\u{1F1E6}\u{1F1FA}",
    "dial_code": "+61"
  },
  {
    "country": "Austria",
    "flag": "\u{1F1E6}\u{1F1F9}",
    "dial_code": "+43"
  },
  {
    "country": "Azerbaijan",
    "flag": "\u{1F1E6}\u{1F1FF}",
    "dial_code": "+994"
  },
  {
    "country": "Burundi",
    "flag": "\u{1F1E7}\u{1F1EE}",
    "dial_code": "+257"
  },
  {
    "country": "Belgium",
    "flag": "\u{1F1E7}\u{1F1EA}",
    "dial_code": "+32"
  },
  {
    "country": "Benin",
    "flag": "\u{1F1E7}\u{1F1EF}",
    "dial_code": "+229"
  },
  {
    "country": "Burkina Faso",
    "flag": "\u{1F1E7}\u{1F1EB}",
    "dial_code": "+226"
  },
  {
    "country": "Bangladesh",
    "flag": "\u{1F1E7}\u{1F1E9}",
    "dial_code": "+880"
  },
  {
    "country": "Bulgaria",
    "flag": "\u{1F1E7}\u{1F1EC}",
    "dial_code": "+359"
  },
  {
    "country": "Bahrain",
    "flag": "\u{1F1E7}\u{1F1ED}",
    "dial_code": "+973"
  },
  {
    "country": "Bahamas",
    "flag": "\u{1F1E7}\u{1F1F8}",
    "dial_code": "+1-242"
  },
  {
    "country": "Bosnia and Herzegovina",
    "flag": "\u{1F1E7}\u{1F1E6}",
    "dial_code": "+387"
  },
  {
    "country": "Belarus",
    "flag": "\u{1F1E7}\u{1F1FE}",
    "dial_code": "+375"
  },
  {
    "country": "Belize",
    "flag": "\u{1F1E7}\u{1F1FF}",
    "dial_code": "+501"
  },
  {
    "country": "Bermuda",
    "flag": "\u{1F1E7}\u{1F1F2}",
    "dial_code": "+1-441"
  },
  {
    "country": "Bolivia",
    "flag": "\u{1F1E7}\u{1F1F4}",
    "dial_code": "+591"
  },
  {
    "country": "Brazil",
    "flag": "\u{1F1E7}\u{1F1F7}",
    "dial_code": "+55"
  },
  {
    "country": "Barbados",
    "flag": "\u{1F1E7}\u{1F1E7}",
    "dial_code": "+1-246"
  },
  {
    "country": "Brunei Darussalam",
    "flag": "\u{1F1E7}\u{1F1F3}",
    "dial_code": "+673"
  },
  {
    "country": "Bhutan",
    "flag": "\u{1F1E7}\u{1F1F9}",
    "dial_code": "+975"
  },
  {
    "country": "Botswana",
    "flag": "\u{1F1E7}\u{1F1FC}",
    "dial_code": "+267"
  },
  {
    "country": "Central African Republic",
    "flag": "\u{1F1E8}\u{1F1EB}",
    "dial_code": "+236"
  },
  {
    "country": "Canada",
    "flag": "\u{1F1E8}\u{1F1E6}",
    "dial_code": "+1"
  },
  {
    "country": "Cocos (Keeling) Islands",
    "flag": "\u{1F1E8}\u{1F1E8}",
    "dial_code": "+61"
  },
  {
    "country": "Switzerland",
    "flag": "\u{1F1E8}\u{1F1ED}",
    "dial_code": "+41"
  },
  {
    "country": "Chile",
    "flag": "\u{1F1E8}\u{1F1F1}",
    "dial_code": "+56"
  },
  {
    "country": "China",
    "flag": "\u{1F1E8}\u{1F1F3}",
    "dial_code": "+86"
  },
  {
    "country": "C\xF4te d'Ivoire",
    "flag": "\u{1F1E8}\u{1F1EE}",
    "dial_code": "+225"
  },
  {
    "country": "Cameroon",
    "flag": "\u{1F1E8}\u{1F1F2}",
    "dial_code": "+237"
  },
  {
    "country": "Congo",
    "flag": "\u{1F1E8}\u{1F1EC}",
    "dial_code": "+242"
  },
  {
    "country": "Colombia",
    "flag": "\u{1F1E8}\u{1F1F4}",
    "dial_code": "+57"
  },
  {
    "country": "Comoros",
    "flag": "\u{1F1F0}\u{1F1F2}",
    "dial_code": "+269"
  },
  {
    "country": "Cabo Verde",
    "flag": "\u{1F1E8}\u{1F1FB}",
    "dial_code": "+238"
  },
  {
    "country": "Costa Rica",
    "flag": "\u{1F1E8}\u{1F1F7}",
    "dial_code": "+506"
  },
  {
    "country": "Cuba",
    "flag": "\u{1F1E8}\u{1F1FA}",
    "dial_code": "+53"
  },
  {
    "country": "Cyprus",
    "flag": "\u{1F1E8}\u{1F1FE}",
    "dial_code": "+357"
  },
  {
    "country": "Czechia",
    "flag": "\u{1F1E8}\u{1F1FF}",
    "dial_code": "+420"
  },
  {
    "country": "Germany",
    "flag": "\u{1F1E9}\u{1F1EA}",
    "dial_code": "+49"
  },
  {
    "country": "Djibouti",
    "flag": "\u{1F1E9}\u{1F1EF}",
    "dial_code": "+253"
  },
  {
    "country": "Dominica",
    "flag": "\u{1F1E9}\u{1F1F2}",
    "dial_code": "+1-767"
  },
  {
    "country": "Denmark",
    "flag": "\u{1F1E9}\u{1F1F0}",
    "dial_code": "+45"
  },
  {
    "country": "Dominican Republic",
    "flag": "\u{1F1E9}\u{1F1F4}",
    "dial_code": "+1-809"
  },
  {
    "country": "Algeria",
    "flag": "\u{1F1E9}\u{1F1FF}",
    "dial_code": "+213"
  },
  {
    "country": "Ecuador",
    "flag": "\u{1F1EA}\u{1F1E8}",
    "dial_code": "+593"
  },
  {
    "country": "Egypt",
    "flag": "\u{1F1EA}\u{1F1EC}",
    "dial_code": "+20"
  },
  {
    "country": "Eritrea",
    "flag": "\u{1F1EA}\u{1F1F7}",
    "dial_code": "+291"
  },
  {
    "country": "Spain",
    "flag": "\u{1F1EA}\u{1F1F8}",
    "dial_code": "+34"
  },
  {
    "country": "Estonia",
    "flag": "\u{1F1EA}\u{1F1EA}",
    "dial_code": "+372"
  },
  {
    "country": "Ethiopia",
    "flag": "\u{1F1EA}\u{1F1F9}",
    "dial_code": "+251"
  },
  {
    "country": "Finland",
    "flag": "\u{1F1EB}\u{1F1EE}",
    "dial_code": "+358"
  },
  {
    "country": "Fiji",
    "flag": "\u{1F1EB}\u{1F1EF}",
    "dial_code": "+679"
  },
  {
    "country": "Falkland Islands (Malvinas)",
    "flag": "\u{1F1EB}\u{1F1F0}",
    "dial_code": "+500"
  },
  {
    "country": "France",
    "flag": "\u{1F1EB}\u{1F1F7}",
    "dial_code": "+33"
  },
  {
    "country": "Faroe Islands",
    "flag": "\u{1F1EB}\u{1F1F4}",
    "dial_code": "+298"
  },
  {
    "country": "Gabon",
    "flag": "\u{1F1EC}\u{1F1E6}",
    "dial_code": "+241"
  },
  {
    "country": "United Kingdom",
    "flag": "\u{1F1EC}\u{1F1E7}",
    "dial_code": "+44"
  },
  {
    "country": "Georgia",
    "flag": "\u{1F1EC}\u{1F1EA}",
    "dial_code": "+995"
  },
  {
    "country": "Guernsey",
    "flag": "\u{1F1EC}\u{1F1EC}",
    "dial_code": "+44"
  },
  {
    "country": "Ghana",
    "flag": "\u{1F1EC}\u{1F1ED}",
    "dial_code": "+233"
  },
  {
    "country": "Gibraltar",
    "flag": "\u{1F1EC}\u{1F1EE}",
    "dial_code": "+350"
  },
  {
    "country": "Guinea",
    "flag": "\u{1F1EC}\u{1F1F3}",
    "dial_code": "+224"
  },
  {
    "country": "Guadeloupe",
    "flag": "\u{1F1EC}\u{1F1F5}",
    "dial_code": "+590"
  },
  {
    "country": "Gambia",
    "flag": "\u{1F1EC}\u{1F1F2}",
    "dial_code": "+220"
  },
  {
    "country": "Guinea-Bissau",
    "flag": "\u{1F1EC}\u{1F1FC}",
    "dial_code": "+245"
  },
  {
    "country": "Equatorial Guinea",
    "flag": "\u{1F1EC}\u{1F1F6}",
    "dial_code": "+240"
  },
  {
    "country": "Greece",
    "flag": "\u{1F1EC}\u{1F1F7}",
    "dial_code": "+30"
  },
  {
    "country": "Grenada",
    "flag": "\u{1F1EC}\u{1F1E9}",
    "dial_code": "+1-473"
  },
  {
    "country": "Greenland",
    "flag": "\u{1F1EC}\u{1F1F1}",
    "dial_code": "+299"
  },
  {
    "country": "Guatemala",
    "flag": "\u{1F1EC}\u{1F1F9}",
    "dial_code": "+502"
  },
  {
    "country": "French Guiana",
    "flag": "\u{1F1EC}\u{1F1EB}",
    "dial_code": "+594"
  },
  {
    "country": "Guam",
    "flag": "\u{1F1EC}\u{1F1FA}",
    "dial_code": "+1-671"
  },
  {
    "country": "Guyana",
    "flag": "\u{1F1EC}\u{1F1FE}",
    "dial_code": "+592"
  },
  {
    "country": "Hong Kong",
    "flag": "\u{1F1ED}\u{1F1F0}",
    "dial_code": "+852"
  },
  {
    "country": "Heard Island and McDonald Islands",
    "flag": "\u{1F1ED}\u{1F1F2}",
    "dial_code": ""
  },
  {
    "country": "Honduras",
    "flag": "\u{1F1ED}\u{1F1F3}",
    "dial_code": "+504"
  },
  {
    "country": "Croatia",
    "flag": "\u{1F1ED}\u{1F1F7}",
    "dial_code": "+385"
  },
  {
    "country": "Haiti",
    "flag": "\u{1F1ED}\u{1F1F9}",
    "dial_code": "+509"
  },
  {
    "country": "Hungary",
    "flag": "\u{1F1ED}\u{1F1FA}",
    "dial_code": "+36"
  },
  {
    "country": "Indonesia",
    "flag": "\u{1F1EE}\u{1F1E9}",
    "dial_code": "+62"
  },
  {
    "country": "Isle of Man",
    "flag": "\u{1F1EE}\u{1F1F2}",
    "dial_code": "+44"
  },
  {
    "country": "India",
    "flag": "\u{1F1EE}\u{1F1F3}",
    "dial_code": "+91"
  },
  {
    "country": "British Indian Ocean Territory",
    "flag": "\u{1F1EE}\u{1F1F4}",
    "dial_code": "+246"
  },
  {
    "country": "Ireland",
    "flag": "\u{1F1EE}\u{1F1EA}",
    "dial_code": "+353"
  },
  {
    "country": "Iran",
    "flag": "\u{1F1EE}\u{1F1F7}",
    "dial_code": "+98"
  },
  {
    "country": "Iraq",
    "flag": "\u{1F1EE}\u{1F1F6}",
    "dial_code": "+964"
  },
  {
    "country": "Iceland",
    "flag": "\u{1F1EE}\u{1F1F8}",
    "dial_code": "+354"
  },
  {
    "country": "Israel",
    "flag": "\u{1F1EE}\u{1F1F1}",
    "dial_code": "+972"
  },
  {
    "country": "Italy",
    "flag": "\u{1F1EE}\u{1F1F9}",
    "dial_code": "+39"
  },
  {
    "country": "Jamaica",
    "flag": "\u{1F1EF}\u{1F1F2}",
    "dial_code": "+1-876"
  },
  {
    "country": "Jersey",
    "flag": "\u{1F1EF}\u{1F1EA}",
    "dial_code": "+44"
  },
  {
    "country": "Jordan",
    "flag": "\u{1F1EF}\u{1F1F4}",
    "dial_code": "+962"
  },
  {
    "country": "Japan",
    "flag": "\u{1F1EF}\u{1F1F5}",
    "dial_code": "+81"
  },
  {
    "country": "Kazakhstan",
    "flag": "\u{1F1F0}\u{1F1FF}",
    "dial_code": "+7"
  },
  {
    "country": "Kenya",
    "flag": "\u{1F1F0}\u{1F1EA}",
    "dial_code": "+254"
  },
  {
    "country": "Kyrgyzstan",
    "flag": "\u{1F1F0}\u{1F1EC}",
    "dial_code": "+996"
  },
  {
    "country": "Cambodia",
    "flag": "\u{1F1F0}\u{1F1ED}",
    "dial_code": "+855"
  },
  {
    "country": "Kiribati",
    "flag": "\u{1F1F0}\u{1F1EE}",
    "dial_code": "+686"
  },
  {
    "country": "South Korea",
    "flag": "\u{1F1F0}\u{1F1F7}",
    "dial_code": "+82"
  },
  {
    "country": "Kuwait",
    "flag": "\u{1F1F0}\u{1F1FC}",
    "dial_code": "+965"
  },
  {
    "country": "Lebanon",
    "flag": "\u{1F1F1}\u{1F1E7}",
    "dial_code": "+961"
  },
  {
    "country": "Liberia",
    "flag": "\u{1F1F1}\u{1F1F7}",
    "dial_code": "+231"
  },
  {
    "country": "Libya",
    "flag": "\u{1F1F1}\u{1F1FE}",
    "dial_code": "+218"
  },
  {
    "country": "Liechtenstein",
    "flag": "\u{1F1F1}\u{1F1EE}",
    "dial_code": "+423"
  },
  {
    "country": "Sri Lanka",
    "flag": "\u{1F1F1}\u{1F1F0}",
    "dial_code": "+94"
  },
  {
    "country": "Lesotho",
    "flag": "\u{1F1F1}\u{1F1F8}",
    "dial_code": "+266"
  },
  {
    "country": "Lithuania",
    "flag": "\u{1F1F1}\u{1F1F9}",
    "dial_code": "+370"
  },
  {
    "country": "Luxembourg",
    "flag": "\u{1F1F1}\u{1F1FA}",
    "dial_code": "+352"
  },
  {
    "country": "Latvia",
    "flag": "\u{1F1F1}\u{1F1FB}",
    "dial_code": "+371"
  },
  {
    "country": "Macao",
    "flag": "\u{1F1F2}\u{1F1F4}",
    "dial_code": "+853"
  },
  {
    "country": "Morocco",
    "flag": "\u{1F1F2}\u{1F1E6}",
    "dial_code": "+212"
  },
  {
    "country": "Monaco",
    "flag": "\u{1F1F2}\u{1F1E8}",
    "dial_code": "+377"
  },
  {
    "country": "Moldova, Republic of",
    "flag": "\u{1F1F2}\u{1F1E9}",
    "dial_code": "+373"
  },
  {
    "country": "Madagascar",
    "flag": "\u{1F1F2}\u{1F1EC}",
    "dial_code": "+261"
  },
  {
    "country": "Maldives",
    "flag": "\u{1F1F2}\u{1F1FB}",
    "dial_code": "+960"
  },
  {
    "country": "Mexico",
    "flag": "\u{1F1F2}\u{1F1FD}",
    "dial_code": "+52"
  },
  {
    "country": "Marshall Islands",
    "flag": "\u{1F1F2}\u{1F1ED}",
    "dial_code": "+692"
  },
  {
    "country": "North Macedonia",
    "flag": "\u{1F1F2}\u{1F1F0}",
    "dial_code": "+389"
  },
  {
    "country": "Mali",
    "flag": "\u{1F1F2}\u{1F1F1}",
    "dial_code": "+223"
  },
  {
    "country": "Malta",
    "flag": "\u{1F1F2}\u{1F1F9}",
    "dial_code": "+356"
  },
  {
    "country": "Myanmar",
    "flag": "\u{1F1F2}\u{1F1F2}",
    "dial_code": "+95"
  },
  {
    "country": "Montenegro",
    "flag": "\u{1F1F2}\u{1F1EA}",
    "dial_code": "+382"
  },
  {
    "country": "Mongolia",
    "flag": "\u{1F1F2}\u{1F1F3}",
    "dial_code": "+976"
  },
  {
    "country": "Northern Mariana Islands",
    "flag": "\u{1F1F2}\u{1F1F5}",
    "dial_code": "+1-670"
  },
  {
    "country": "Mozambique",
    "flag": "\u{1F1F2}\u{1F1FF}",
    "dial_code": "+258"
  },
  {
    "country": "Mauritania",
    "flag": "\u{1F1F2}\u{1F1F7}",
    "dial_code": "+222"
  },
  {
    "country": "Montserrat",
    "flag": "\u{1F1F2}\u{1F1F8}",
    "dial_code": "+1-664"
  },
  {
    "country": "Martinique",
    "flag": "\u{1F1F2}\u{1F1F6}",
    "dial_code": "+596"
  },
  {
    "country": "Mauritius",
    "flag": "\u{1F1F2}\u{1F1FA}",
    "dial_code": "+230"
  },
  {
    "country": "Malawi",
    "flag": "\u{1F1F2}\u{1F1FC}",
    "dial_code": "+265"
  },
  {
    "country": "Malaysia",
    "flag": "\u{1F1F2}\u{1F1FE}",
    "dial_code": "+60"
  },
  {
    "country": "Mayotte",
    "flag": "\u{1F1FE}\u{1F1F9}",
    "dial_code": "+262"
  },
  {
    "country": "Namibia",
    "flag": "\u{1F1F3}\u{1F1E6}",
    "dial_code": "+264"
  },
  {
    "country": "New Caledonia",
    "flag": "\u{1F1F3}\u{1F1E8}",
    "dial_code": "+687"
  },
  {
    "country": "Niger",
    "flag": "\u{1F1F3}\u{1F1EA}",
    "dial_code": "+227"
  },
  {
    "country": "Norfolk Island",
    "flag": "\u{1F1F3}\u{1F1EB}",
    "dial_code": "+672"
  },
  {
    "country": "Nigeria",
    "flag": "\u{1F1F3}\u{1F1EC}",
    "dial_code": "+234"
  },
  {
    "country": "Nicaragua",
    "flag": "\u{1F1F3}\u{1F1EE}",
    "dial_code": "+505"
  },
  {
    "country": "Niue",
    "flag": "\u{1F1F3}\u{1F1FA}",
    "dial_code": "+683"
  },
  {
    "country": "Netherlands",
    "flag": "\u{1F1F3}\u{1F1F1}",
    "dial_code": "+31"
  },
  {
    "country": "Norway",
    "flag": "\u{1F1F3}\u{1F1F4}",
    "dial_code": "+47"
  },
  {
    "country": "Nepal",
    "flag": "\u{1F1F3}\u{1F1F5}",
    "dial_code": "+977"
  },
  {
    "country": "Nauru",
    "flag": "\u{1F1F3}\u{1F1F7}",
    "dial_code": "+674"
  },
  {
    "country": "New Zealand",
    "flag": "\u{1F1F3}\u{1F1FF}",
    "dial_code": "+64"
  },
  {
    "country": "Oman",
    "flag": "\u{1F1F4}\u{1F1F2}",
    "dial_code": "+968"
  },
  {
    "country": "Pakistan",
    "flag": "\u{1F1F5}\u{1F1F0}",
    "dial_code": "+92"
  },
  {
    "country": "Panama",
    "flag": "\u{1F1F5}\u{1F1E6}",
    "dial_code": "+507"
  },
  {
    "country": "Pitcairn",
    "flag": "\u{1F1F5}\u{1F1F3}",
    "dial_code": ""
  },
  {
    "country": "Peru",
    "flag": "\u{1F1F5}\u{1F1EA}",
    "dial_code": "+51"
  },
  {
    "country": "Philippines",
    "flag": "\u{1F1F5}\u{1F1ED}",
    "dial_code": "+63"
  },
  {
    "country": "Palau",
    "flag": "\u{1F1F5}\u{1F1FC}",
    "dial_code": "+680"
  },
  {
    "country": "Papua New Guinea",
    "flag": "\u{1F1F5}\u{1F1EC}",
    "dial_code": "+675"
  },
  {
    "country": "Poland",
    "flag": "\u{1F1F5}\u{1F1F1}",
    "dial_code": "+48"
  },
  {
    "country": "Puerto Rico",
    "flag": "\u{1F1F5}\u{1F1F7}",
    "dial_code": "+1-787"
  },
  {
    "country": "North Korea",
    "flag": "\u{1F1F0}\u{1F1F5}",
    "dial_code": "+850"
  },
  {
    "country": "Portugal",
    "flag": "\u{1F1F5}\u{1F1F9}",
    "dial_code": "+351"
  },
  {
    "country": "Paraguay",
    "flag": "\u{1F1F5}\u{1F1FE}",
    "dial_code": "+595"
  },
  {
    "country": "Palestine",
    "flag": "\u{1F1F5}\u{1F1F8}",
    "dial_code": "+970"
  },
  {
    "country": "French Polynesia",
    "flag": "\u{1F1F5}\u{1F1EB}",
    "dial_code": "+689"
  },
  {
    "country": "Qatar",
    "flag": "\u{1F1F6}\u{1F1E6}",
    "dial_code": "+974"
  },
  {
    "country": "R\xE9union",
    "flag": "\u{1F1F7}\u{1F1EA}",
    "dial_code": "+262"
  },
  {
    "country": "Romania",
    "flag": "\u{1F1F7}\u{1F1F4}",
    "dial_code": "+40"
  },
  {
    "country": "Russian Federation",
    "flag": "\u{1F1F7}\u{1F1FA}",
    "dial_code": "+7"
  },
  {
    "country": "Rwanda",
    "flag": "\u{1F1F7}\u{1F1FC}",
    "dial_code": "+250"
  },
  {
    "country": "Saudi Arabia",
    "flag": "\u{1F1F8}\u{1F1E6}",
    "dial_code": "+966"
  },
  {
    "country": "Sudan",
    "flag": "\u{1F1F8}\u{1F1E9}",
    "dial_code": "+249"
  },
  {
    "country": "Senegal",
    "flag": "\u{1F1F8}\u{1F1F3}",
    "dial_code": "+221"
  },
  {
    "country": "Singapore",
    "flag": "\u{1F1F8}\u{1F1EC}",
    "dial_code": "+65"
  },
  {
    "country": "Sierra Leone",
    "flag": "\u{1F1F8}\u{1F1F1}",
    "dial_code": "+232"
  },
  {
    "country": "El Salvador",
    "flag": "\u{1F1F8}\u{1F1FB}",
    "dial_code": "+503"
  },
  {
    "country": "San Marino",
    "flag": "\u{1F1F8}\u{1F1F2}",
    "dial_code": "+378"
  },
  {
    "country": "Somalia",
    "flag": "\u{1F1F8}\u{1F1F4}",
    "dial_code": "+252"
  },
  {
    "country": "Serbia",
    "flag": "\u{1F1F7}\u{1F1F8}",
    "dial_code": "+381"
  },
  {
    "country": "South Sudan",
    "flag": "\u{1F1F8}\u{1F1F8}",
    "dial_code": "+211"
  },
  {
    "country": "Sao Tome and Principe",
    "flag": "\u{1F1F8}\u{1F1F9}",
    "dial_code": "+239"
  },
  {
    "country": "Suriname",
    "flag": "\u{1F1F8}\u{1F1F7}",
    "dial_code": "+597"
  },
  {
    "country": "Slovakia",
    "flag": "\u{1F1F8}\u{1F1F0}",
    "dial_code": "+421"
  },
  {
    "country": "Slovenia",
    "flag": "\u{1F1F8}\u{1F1EE}",
    "dial_code": "+386"
  },
  {
    "country": "Sweden",
    "flag": "\u{1F1F8}\u{1F1EA}",
    "dial_code": "+46"
  },
  {
    "country": "Eswatini",
    "flag": "\u{1F1F8}\u{1F1FF}",
    "dial_code": "+268"
  },
  {
    "country": "Seychelles",
    "flag": "\u{1F1F8}\u{1F1E8}",
    "dial_code": "+248"
  },
  {
    "country": "Syrian Arab Republic",
    "flag": "\u{1F1F8}\u{1F1FE}",
    "dial_code": "+963"
  },
  {
    "country": "Turks and Caicos Islands",
    "flag": "\u{1F1F9}\u{1F1E8}",
    "dial_code": "+1-649"
  },
  {
    "country": "Chad",
    "flag": "\u{1F1F9}\u{1F1E9}",
    "dial_code": "+235"
  },
  {
    "country": "Togo",
    "flag": "\u{1F1F9}\u{1F1EC}",
    "dial_code": "+228"
  },
  {
    "country": "Thailand",
    "flag": "\u{1F1F9}\u{1F1ED}",
    "dial_code": "+66"
  },
  {
    "country": "Tajikistan",
    "flag": "\u{1F1F9}\u{1F1EF}",
    "dial_code": "+992"
  },
  {
    "country": "Tokelau",
    "flag": "\u{1F1F9}\u{1F1F0}",
    "dial_code": "+690"
  },
  {
    "country": "Turkmenistan",
    "flag": "\u{1F1F9}\u{1F1F2}",
    "dial_code": "+993"
  },
  {
    "country": "Timor-Leste",
    "flag": "\u{1F1F9}\u{1F1F1}",
    "dial_code": "+670"
  },
  {
    "country": "Tonga",
    "flag": "\u{1F1F9}\u{1F1F4}",
    "dial_code": "+676"
  },
  {
    "country": "Trinidad and Tobago",
    "flag": "\u{1F1F9}\u{1F1F9}",
    "dial_code": "+1-868"
  },
  {
    "country": "Tunisia",
    "flag": "\u{1F1F9}\u{1F1F3}",
    "dial_code": "+216"
  },
  {
    "country": "Turkey",
    "flag": "\u{1F1F9}\u{1F1F7}",
    "dial_code": "+90"
  },
  {
    "country": "Tuvalu",
    "flag": "\u{1F1F9}\u{1F1FB}",
    "dial_code": "+688"
  },
  {
    "country": "Tanzania, United Republic of",
    "flag": "\u{1F1F9}\u{1F1FF}",
    "dial_code": "+255"
  },
  {
    "country": "Uganda",
    "flag": "\u{1F1FA}\u{1F1EC}",
    "dial_code": "+256"
  },
  {
    "country": "Ukraine",
    "flag": "\u{1F1FA}\u{1F1E6}",
    "dial_code": "+380"
  },
  {
    "country": "Uruguay",
    "flag": "\u{1F1FA}\u{1F1FE}",
    "dial_code": "+598"
  },
  {
    "country": "United States",
    "flag": "\u{1F1FA}\u{1F1F8}",
    "dial_code": "+1"
  },
  {
    "country": "Uzbekistan",
    "flag": "\u{1F1FA}\u{1F1FF}",
    "dial_code": "+998"
  },
  {
    "country": "Vatican City State",
    "flag": "\u{1F1FB}\u{1F1E6}",
    "dial_code": "+379"
  },
  {
    "country": "Venezuela",
    "flag": "\u{1F1FB}\u{1F1EA}",
    "dial_code": "+58"
  },
  {
    "country": "Virgin Islands, British",
    "flag": "\u{1F1FB}\u{1F1EC}",
    "dial_code": ""
  },
  {
    "country": "Virgin Islands, U.S.",
    "flag": "\u{1F1FB}\u{1F1EE}",
    "dial_code": "+1-340"
  },
  {
    "country": "Viet Nam",
    "flag": "\u{1F1FB}\u{1F1F3}",
    "dial_code": "+84"
  },
  {
    "country": "Vanuatu",
    "flag": "\u{1F1FB}\u{1F1FA}",
    "dial_code": "+678"
  },
  {
    "country": "Wallis and Futuna",
    "flag": "\u{1F1FC}\u{1F1EB}",
    "dial_code": ""
  },
  {
    "country": "Samoa",
    "flag": "\u{1F1FC}\u{1F1F8}",
    "dial_code": "+685"
  },
  {
    "country": "Yemen",
    "flag": "\u{1F1FE}\u{1F1EA}",
    "dial_code": "+967"
  },
  {
    "country": "South Africa",
    "flag": "\u{1F1FF}\u{1F1E6}",
    "dial_code": "+27"
  },
  {
    "country": "Zambia",
    "flag": "\u{1F1FF}\u{1F1F2}",
    "dial_code": "+260"
  },
  {
    "country": "Zimbabwe",
    "flag": "\u{1F1FF}\u{1F1FC}",
    "dial_code": "+263"
  }
];
countries = countries.sort(
  (a, b) => a.country.localeCompare(b.country)
);
const eventDate = "Friday, January 8, 2027";
const eventTime = "5:00 PM \u2013 9:00 PM GMT+0";
const venueName = "Lunar Strategy";
const venueCity = "Lisboa, Portugal";
const venueAddress = "Av. Duque de Loul\xE9 24A, 1050-090 Lisboa, Portugal";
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
          _push(`<span class="mx-1 text-gray-600">\xD7</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span>`);
      });
      _push(`<!--]--></div><div class="relative z-10"><p class="uppercase tracking-[3px] text-[11px] text-gray-400 mb-2">${ssrInterpolate(eventDate)}</p><h1 class="text-[30px] md:text-[40px] leading-[1.05] font-bold">Canton Liquidity<br>Evening: Lisbon</h1></div></div><p class="text-gray-400 text-[13px] mb-1">${ssrInterpolate(eventDate)} \xB7 ${ssrInterpolate(eventTime)}</p><p class="text-gray-400 text-[13px] mb-8">${ssrInterpolate(venueName)}, ${ssrInterpolate(venueCity)}</p><h2 class="text-[22px] md:text-[26px] font-semibold mb-3">Can&#39;t make it in person?</h2><p class="text-gray-300 text-[15px] leading-relaxed mb-8"> Drop your email and number below and we&#39;ll send you a heads-up right when things kick off, plus live updates through the evening \u2014 so you don&#39;t have to refresh your registration page all night. </p>`);
      if (unref(submitted)) {
        _push(`<div class="border border-green-500/30 bg-green-500/10 rounded-xl p-6 text-center"><p class="text-[18px] font-medium mb-1">You&#39;re on the list \u{1F389}</p><p class="text-gray-300 text-[14px] mb-3"> We&#39;ll text and email you when the event is about to start, and we sent a welcome email to <span class="text-white font-medium">${ssrInterpolate(unref(email))}</span>. </p><p class="text-amber-300 text-[13.5px] font-medium mb-3"> Don&#39;t see the welcome email in your inbox? Check your spam or junk folder and mark it as &quot;Not spam&quot;. </p>`);
        if (unref(assignedRaffleNumber)) {
          _push(`<p class="text-gray-200 text-[14px]"> Your 6-digit raffle number: <span class="font-mono font-semibold tracking-wider text-white">${ssrInterpolate(unref(assignedRaffleNumber))}</span></p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<form class="flex flex-col gap-5"><div><label class="block text-[13px] text-gray-400 mb-2">Email</label><input${ssrRenderAttr("value", unref(email))} type="email" required placeholder="you@example.com" class="w-full bg-[#211f2b] border border-white/10 rounded-lg px-4 py-3 text-[15px] outline-none focus:border-white/30 transition"></div><div><label class="block text-[13px] text-gray-400 mb-2">Phone number</label><div class="flex gap-2 relative"><div class="relative"><button type="button" class="flex items-center gap-2 bg-[#211f2b] border border-white/10 rounded-lg px-3 py-3 text-[15px] min-w-[110px]"><span>${ssrInterpolate(unref(selectedCountry).flag)}</span><span class="text-gray-300">${ssrInterpolate(unref(selectedCountry).dial_code)}</span><span class="ml-auto text-gray-500 text-[10px]">\u25BC</span></button>`);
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
        _push(`<button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="mt-2 bg-white text-black font-medium rounded-lg py-3 text-[15px] disabled:opacity-50">${ssrInterpolate(unref(loading) ? "Submitting..." : "Notify me")}</button><div class="flex items-start gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-2"><span class="text-[16px] leading-none">\u{1F4EC}</span><p class="text-[12.5px] text-gray-400 leading-relaxed"> Once you register, we&#39;ll send your welcome email and 6-digit raffle number. Be sure to check your spam or junk folder if it doesn&#39;t show up right away, and add <span class="text-gray-200">updates@luma-canton.com</span> to your contacts. </p></div></form>`);
      }
      _push(`<div class="mt-14 pt-10 border-t border-white/10"><p class="text-[13px] text-gray-400 mb-3">Hosted by</p><p class="text-[15px]"><!--[-->`);
      ssrRenderList(hostedBy, (h, i) => {
        _push(`<!--[--><span class="text-gray-200">${ssrInterpolate(h)}</span>`);
        if (i < hostedBy.length - 1) {
          _push(`<span class="mx-2 text-gray-600">\xD7</span>`);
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
      title: "Luma Newsletter - Canton Liquidity Evening: Lisbon \u2014 Friday, Jan 8, 2027",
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

export { _sfc_main as default };
//# sourceMappingURL=index-CrAeXBYo.mjs.map
