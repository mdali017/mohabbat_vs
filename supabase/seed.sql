-- Made by scripts/build-seed.ts from src/content. Do not edit by hand.

-- Run once, after migrations/0001_portfolio.sql. Safe to run again: it never overwrites.



insert into public.profile (id, name, role, headline, intro, about, location, email, available, github_url, linkedin_url, cv_url)
values (1,
   'Mohabbat Ali',
   'Full-stack developer',
   'I build the software businesses run on.',
   'Full-stack developer in Dhaka, working in Next.js, Node.js and Postgres. Lately that means an ERP for a chemicals manufacturer, a commerce platform, and a profit dashboard for online sellers.',
   'I came to software from zoology. I was a student at Dhaka College when I took a complete web development course with Programming Hero in 2023, and I have been building ever since. There are more than 150 public repositories on my GitHub, and you can watch the work grow up in them.

The early ones are MERN stores and restaurant sites. The recent ones are business systems that keep count of money: stock, orders, invoices, courier settlements. I like that kind of work because it has to be right, and because the person using it all day notices every shortcut.

I take a project from the database up to the last button, and I write it so another developer can pick it up after me.',
   'Dhaka, Bangladesh',
   'mohabbatalit8@gmail.com',
   true,
   'https://github.com/mdali017',
   'https://www.linkedin.com/in/md-mohabbat-ali/',
   null)
on conflict (id) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('naba-erp',
   'NABA ERP',
   'One system for a chemicals manufacturer, from raw material to dealer payment',
   'A manufacturing and distribution ERP for NABA Global Limited, a construction chemicals company in Dhaka. Purchasing, stock, production, dealer sales and accounts share one database.',
   'NABA Global makes construction chemicals and sells them through dealers. That means raw material coming in, batches being produced, stock moving, dealers buying on credit, and accounts trying to keep up with all of it.

The system covers the whole chain. A goods receipt, a production batch and a dealer invoice all pass through the same ledger and stock services, so the figures in one module agree with the figures in the next.

It is built for more than one company from the start: each company''s data is kept apart, and every user sees only what their role allows. The interface works in Bangla and English.',
   2026,
   'in_progress',
   array['Next.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Supabase', 'Redis', 'BullMQ']::text[],
   array['Shared ledger and stock services, so sales, purchasing and accounts post to the same books', 'Company isolation and role permissions on every module', 'Encrypted nightly backup of each company, with a restore test to prove the files work', 'Bangla and English interface, in light and dark']::text[],
   null,
   null,
   null,
   true,
   true,
   10,
   '2026-12-26T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('profit-ads-intelligence',
   'Profit & Ads Intelligence',
   'What an online seller really earned, after ads, couriers and returns',
   'For a seller in Bangladesh, an order is only money once the courier delivers it and the cash comes back. This platform joins Meta Ads, orders and courier status to work out true net profit.',
   'Meta''s dashboard counts a purchase when someone presses the button. With cash on delivery, that is a promise and not a payment: parcels get refused, returned and lost, and the ad money is already spent.

This platform puts the three sources side by side. Ad spend comes from the Meta Marketing API, orders from WooCommerce or manual entry, and delivery status from Steadfast, Pathao and RedX. The profit engine then takes product cost, shipping, return losses and overheads out of the cash that was actually collected.

The result is a return on ad spend based on delivered orders, which is often a very different number from the one the ad platform reports.',
   2026,
   'in_progress',
   array['FastAPI', 'Python', 'Next.js', 'TypeScript', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'Tailwind CSS']::text[],
   array['Compares the sales Meta claims with the cash couriers delivered', 'Courier reconciliation with Steadfast, Pathao and RedX', 'Profit and loss after product cost, shipping, returns, ads and overheads', 'Separate workspaces with their own members and roles']::text[],
   null,
   null,
   'https://github.com/mdali017/E-commerce-Profit-Ads-intelligence',
   true,
   true,
   20,
   '2026-12-22T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('ecommerce-os',
   'Ecommerce OS',
   'Storefront, orders and point of sale in one place, in Bangla and English',
   'A commerce platform for shops in Bangladesh: a bilingual storefront for customers and an admin where the owner runs products, orders, returns, coupons, campaigns and counter sales.',
   'Most small shops run their online store in one tool, their counter in another and their stock in a spreadsheet. Ecommerce OS puts them behind one login.

Customers get a storefront in Bangla or English with categories, search, wishlists and checkout. The owner gets an admin for products, orders, returns, shipping and reviews, a point-of-sale screen for walk-in customers, and control over the home page without touching code.

Products can be brought in from a spreadsheet, because that is where most shops already keep them.',
   2026,
   'live',
   array['Next.js', 'TypeScript', 'Redux Toolkit', 'Express', 'Supabase', 'Zod', 'JWT']::text[],
   array['Bilingual storefront with search, wishlist and checkout', 'Point-of-sale screen beside online orders and returns', 'Bulk product import from spreadsheets', 'Campaigns, coupons and a home page the owner can rearrange']::text[],
   '/projects/ecommerceos.webp',
   'https://ecommerceos-fronend.vercel.app',
   'https://github.com/mdali017/ecommerceos_fronend',
   true,
   true,
   30,
   '2026-07-14T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('hotel-management',
   'Hotel Management',
   'Online booking for guests, a full front desk for the staff',
   'A hotel site where guests check availability and book, joined to a back office for rooms, corporate bookings, checkouts, housekeeping, payments and reports.',
   'The public side is simple on purpose: pick your dates, see what is free, book.

The back office is where the work is. Staff handle walk-in, online and corporate bookings, day-long packages and room lists, and can see at a glance who checks out today and who is overdue. Invoices print from the browser.

Housekeeping, room complaints, extra payments and a log book sit in the same system, so the front desk does not need a paper register beside the screen.',
   2025,
   'completed',
   array['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Redux Toolkit', 'TanStack Query', 'Cloudinary']::text[],
   array['Availability search and online booking', 'Corporate bookings, day-long packages and add-ons', 'Printable invoices, card payments and date-range reports', 'Housekeeping, room complaints and a staff log book']::text[],
   null,
   null,
   'https://github.com/mdali017/hotel-management-frontend',
   true,
   true,
   40,
   '2025-06-28T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('chakri-prep',
   'Chakri Prep',
   'Practice for Bangladesh job exams, written in Bangla first',
   'A study app for people preparing for BCS, bank and police exams. Question practice and timed tests, designed for a phone and for Bangla text from the first screen.',
   'Chakri means job. Hundreds of thousands of people sit government and bank exams in Bangladesh every year, and most of them study on a phone.

So the app starts there. Bangla is the main language and not a translation, the type is set for Bangla line height, and every control is big enough for a thumb.

Underneath, the database is built to stay quick with a large question bank, and the correct option is never sent to the browser before the question has been answered.',
   2026,
   'in_progress',
   array['Next.js', 'TypeScript', 'Redux Toolkit', 'Express', 'Supabase', 'pgvector', 'Playwright']::text[],
   array['Bangla-first interface with English as the second language', 'Correct answers stay on the server until a question is answered', 'Row level security on every table', 'Built phone-first, with large touch targets and quick loading']::text[],
   null,
   null,
   'https://github.com/mdali017/job_preparation_smart_app',
   true,
   true,
   50,
   '2026-12-26T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('image-to-pdf',
   'Image to PDF',
   'Turn 40 photos into one PDF without uploading any of them',
   'A free tool that crops, rotates, reorders and joins photos into a PDF. Everything runs in the browser, so the pictures never leave the device.',
   'People photograph documents and then hand them to a website they know nothing about in order to get a PDF. This one never receives the files at all: cropping, rotating and building the PDF all happen on the visitor''s own phone or laptop.

Pages can be dragged into order by touch or mouse, and the built-in camera checks for blur before it keeps a shot.',
   2026,
   'live',
   array['Next.js', 'TypeScript', 'pdf-lib', 'Tailwind CSS']::text[],
   array['Private by design: no upload and no server processing', 'Crop, rotate and drag pages into order', 'Built-in camera that warns about blurry photos']::text[],
   '/projects/imagetopdf.webp',
   'https://imagetopdf-phi.vercel.app',
   'https://github.com/mdali017/image_to_pdf',
   true,
   true,
   60,
   '2026-11-02T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('premier-properties',
   'Premier Properties',
   'A property site with search, listings and agent pages',
   'A design concept for a real estate agency: property search by type and price, listing pages, and agent profiles.',
   'A front-end concept for an estate agency, with sample listings. Visitors can filter by type and price, open a listing and get in touch with an agent.',
   2025,
   'live',
   array['Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'React Hook Form']::text[],
   array['Search by location, type and price', 'Listing and agent pages', 'Accessible Radix UI components']::text[],
   '/projects/premier.webp',
   'https://premier-properties-iota.vercel.app',
   'https://github.com/mdali017/Premier_Properties',
   false,
   true,
   70,
   '2025-10-04T00:00:00Z')
on conflict (slug) do nothing;

insert into public.projects (slug, title, tagline, summary, body, year, status, stack, highlights, cover_url, live_url, repo_url, featured, published, sort_order, updated_at)
values ('restro-queen',
   'Restro Queen',
   'Restaurant menu, ordering and card payment',
   'A MERN restaurant site where customers order from the menu and pay by card, and the owner manages dishes and users from a dashboard.',
   'One of my first complete MERN projects. Customers browse the menu by category, fill a cart and pay through Stripe. Admins add dishes, manage the menu and see every user.',
   2023,
   'live',
   array['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'JWT']::text[],
   array['Cart and card payment with Stripe', 'Separate customer and admin dashboards', 'Payment history for customers']::text[],
   '/projects/restroqueen.webp',
   'https://restro-queen-45b4c.web.app',
   'https://github.com/mdali017/restro-queen-client',
   false,
   true,
   80,
   '2023-12-04T00:00:00Z')
on conflict (slug) do nothing;

