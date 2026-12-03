-- Smart Voyage: monthly offers (the "Featured Offer" section on the Business and Economy pages).
-- Run once in Supabase -> SQL Editor -> New query -> paste -> Run. Safe to re-run.
--
-- Staff edit offers in the admin page. The website shows the most recently updated offer that is
-- switched on and whose dates (if any) include today.

create table if not exists public.offers (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  active      boolean not null default false,
  starts_on   date,
  ends_on     date,
  content     jsonb not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  text
);
create index if not exists offers_active_idx on public.offers (active, updated_at desc);
alter table public.offers enable row level security;

drop trigger if exists offers_touch_updated_at on public.offers;
create trigger offers_touch_updated_at
  before update on public.offers
  for each row execute function public.touch_updated_at();

-- Anyone may read offers that are switched on (the website shows them). Drafts stay private.
drop policy if exists "Anyone can read live offers" on public.offers;
create policy "Anyone can read live offers"
  on public.offers for select
  to anon, authenticated
  using (active);

grant select on public.offers to anon, authenticated;
grant select, insert, update, delete on public.offers to service_role;

-- The September offer that was on the site before the editor existed
insert into public.offers (name, active, content)
select 'September Hajj/Umrah offer', true, '{
  "label": "Featured Offer",
  "since": "Since 2004 · Last 22 Years Experience",
  "title": "September",
  "subtitle": "Dhamaka Dhamaal Offer",
  "routeText": "Ex Mumbai  |  Direct Flight:",
  "routeCode": "BOM–JED–BOM",
  "airlines": [
    "Air India",
    "IndiGo"
  ],
  "trustedText": "Trusted by Thousands",
  "groups": [
    {
      "label": "Group 1",
      "from": "14 Sep",
      "to": "28 Sep"
    },
    {
      "label": "Group 2",
      "from": "21 Sep",
      "to": "05 Oct"
    },
    {
      "label": "Group 3",
      "from": "28 Sep",
      "to": "12 Oct"
    }
  ],
  "durationText": "15 Days",
  "durationTag": "Direct Flight",
  "packages": [
    {
      "style": "saver",
      "name": "Super Saver",
      "duration": "Package (15 Days)",
      "prices": [
        {
          "label": "5 Bed",
          "price": "₹76,786/-"
        },
        {
          "label": "4 Bed",
          "price": "₹81,786/-"
        },
        {
          "label": "3 Bed",
          "price": "₹88,786/-"
        },
        {
          "label": "2 Bed",
          "price": "₹1,02,786/-"
        }
      ],
      "hotels": [
        {
          "city": "Makkah Hotel",
          "name": "Rawafed Al Asimah or Similar",
          "tag": "Free Bus Service",
          "tagStyle": "free-bus"
        },
        {
          "city": "Madina Hotel",
          "name": "Jood Marjan or Similar",
          "tag": "900 Mtr",
          "tagStyle": "distance"
        }
      ]
    },
    {
      "style": "budget",
      "name": "Budget",
      "duration": "Package (15 Days)",
      "prices": [
        {
          "label": "5 Bed",
          "price": "₹87,786/-"
        },
        {
          "label": "4 Bed",
          "price": "₹91,786/-"
        },
        {
          "label": "3 Bed",
          "price": "₹1,03,786/-"
        },
        {
          "label": "2 Bed",
          "price": "₹1,13,786/-"
        }
      ],
      "hotels": [
        {
          "city": "Makkah Hotel",
          "name": "Burj Al Deafah or Similar",
          "tag": "900 Mtr",
          "tagStyle": "distance"
        },
        {
          "city": "Madina Hotel",
          "name": "Najoom Al Madina or Similar",
          "tag": "500 Mtr",
          "tagStyle": "distance"
        }
      ]
    },
    {
      "style": "silver",
      "name": "Silver",
      "duration": "Package (15 Days)",
      "prices": [
        {
          "label": "5 Bed",
          "price": "₹92,786/-"
        },
        {
          "label": "4 Bed",
          "price": "₹97,786/-"
        },
        {
          "label": "3 Bed",
          "price": "₹1,04,786/-"
        },
        {
          "label": "2 Bed",
          "price": "₹1,17,786/-"
        }
      ],
      "hotels": [
        {
          "city": "Makkah Hotel",
          "name": "Wahat Al Deafah or Similar",
          "tag": "500 Mtr",
          "tagStyle": "distance"
        },
        {
          "city": "Madina Hotel",
          "name": "Three Point or Similar",
          "tag": "300 Mtr",
          "tagStyle": "distance"
        }
      ]
    },
    {
      "style": "gold",
      "name": "Gold",
      "duration": "Package (15 Days)",
      "prices": [
        {
          "label": "5 Bed",
          "price": "₹1,05,786/-"
        },
        {
          "label": "4 Bed",
          "price": "₹1,08,786/-"
        },
        {
          "label": "3 Bed",
          "price": "₹1,16,786/-"
        },
        {
          "label": "2 Bed",
          "price": "₹1,28,786/-"
        }
      ],
      "hotels": [
        {
          "city": "Makkah Hotel",
          "name": "Elaf Diamond / Elaf Golden or Similar",
          "tag": "250 Mtr",
          "tagStyle": "distance"
        },
        {
          "city": "Madina Hotel",
          "name": "Marjan Golden or Similar",
          "tag": "100 Mtr",
          "tagStyle": "distance"
        }
      ]
    }
  ],
  "childTitle": "Child Policy",
  "children": [
    {
      "icon": "👶",
      "age": "Infant",
      "range": "(0–2 yrs)",
      "price": "₹38,786/-",
      "sameAsAdult": false
    },
    {
      "icon": "🧒",
      "age": "Child",
      "range": "(2–5 yrs)",
      "price": "₹65,786/-",
      "sameAsAdult": false
    },
    {
      "icon": "👦",
      "age": "Child",
      "range": "(6–11 yrs)",
      "price": "₹71,786/-",
      "sameAsAdult": false
    },
    {
      "icon": "🛏️",
      "age": "Child + Bed",
      "range": "",
      "price": "Same as Adult",
      "sameAsAdult": true
    }
  ],
  "inclusionsTitle": "Our Complete Hajj Experience — All Under One Roof",
  "inclusions": [
    {
      "icon": "🎫",
      "text": "Ticket"
    },
    {
      "icon": "📋",
      "text": "Visa"
    },
    {
      "icon": "🏨",
      "text": "Accommodation"
    },
    {
      "icon": "🚌",
      "text": "Transport"
    },
    {
      "icon": "🍽️",
      "text": "3 Time Food"
    },
    {
      "icon": "👔",
      "text": "Laundry"
    },
    {
      "icon": "💧",
      "text": "Zamzam"
    },
    {
      "icon": "🎁",
      "text": "Welcome Kit"
    },
    {
      "icon": "🕌",
      "text": "Ziyarats"
    }
  ],
  "contactName": "Abdul Hadi",
  "contactLabel": "Call for More Info",
  "contactPhone": "9324369143",
  "supportText": "24×7 Support",
  "branches": [
    "Jogeshwari West Mumbai",
    "Goa Sawantwadi",
    "Nagpur",
    "Muradabad"
  ]
}'::jsonb
where not exists (select 1 from public.offers);
