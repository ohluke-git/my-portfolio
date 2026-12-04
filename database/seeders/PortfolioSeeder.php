<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Portfolio content for Cyrus Client B. Remolano.
 *
 * After editing, run: php artisan migrate:fresh --seed
 */
class PortfolioSeeder extends Seeder
{
    /**
     * Seed the portfolio content.
     */
    public function run(): void
    {
        $projects = [
            [
                'title' => 'MCC Campus Mart',
                'summary' => 'An integrated marketplace and online donation system for Mandaue City College.',
                'role' => 'Project Manager',
                'awards' => [
                    'Capstone & Research Project of the Year Award, School of Technology IT Department (November 8, 2026)',
                    'Best Teamwork & Defense Synergy Award',
                    'Outstanding Oral Defense Presentation Award',
                    'Outstanding Presenter Award (individual, Cyrus Client B. Remolano)',
                    'Best Abstract Paper Award, Mandaue City College 3rd Multidisciplinary Research Congress',
                    '1st Placer, Podium Presentation (Student Category), Mandaue City College 3rd Multidisciplinary Research Congress',
                ],
                'description' => 'MCC Campus Mart is the official student marketplace of Mandaue City College. It gives the school '
                    .'one place to buy, sell, trade and donate textbooks, gadgets, uniforms, supplies and anything else worth '
                    .'passing on. Because it is built for one campus rather than the whole internet, the person on the other '
                    ."end of a deal is a classmate you can actually meet between classes.\n\n"
                    .'Every listing is reviewed before it goes live: an AI moderator checks it against the school\'s marketplace '
                    .'rules, and faculty moderators have the final word. Deals are arranged through in-app messages, paid for '
                    .'through GCash straight to the seller, and tracked from order to hand-off. Students can also swap items '
                    .'through peer-to-peer trades, and anyone, even without an account, can give items or funds through the '
                    ."Donation E-Drive and follow it with a tracking code.\n\n"
                    .'Campus Mart installs on a phone or desktop like an app, with no app store, and sends push notifications '
                    .'for new listings, messages, orders and trades. Role-based access separates students, moderators and '
                    ."administrators, each with their own dashboard.\n\n"
                    .'As Project Manager of this capstone, I led the team using a work breakdown structure, Gantt charts '
                    .'and task-dependency planning.',
                'tech_stack' => ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS', 'PWA', 'Web Push', 'Google Gemini API', 'Google Sign-In', 'GCash'],
                'image_path' => 'images/projects/campusmart/cover.webp',
                'gallery' => [
                    ['path' => 'images/projects/campusmart/landing-01-hero.webp', 'caption' => 'Landing page'],
                    ['path' => 'images/projects/campusmart/landing-02-about.webp', 'caption' => 'About: a marketplace that stays on campus'],
                    ['path' => 'images/projects/campusmart/landing-03-crew.webp', 'caption' => 'Meet the crew: the ways an item changes hands'],
                    ['path' => 'images/projects/campusmart/landing-04-how-it-works.webp', 'caption' => 'How it works: from post to hand-off'],
                    ['path' => 'images/projects/campusmart/landing-05-safety.webp', 'caption' => 'Every listing reviewed before anyone sees it'],
                    ['path' => 'images/projects/campusmart/landing-06-app.webp', 'caption' => 'Installable app with push notifications'],
                    ['path' => 'images/projects/campusmart/landing-07-sign-up.webp', 'caption' => 'Sign-up call to action'],
                    ['path' => 'images/projects/campusmart/landing-08-dark-mode.webp', 'caption' => 'Landing page in dark mode'],
                    ['path' => 'images/projects/campusmart/02-layout.webp', 'caption' => 'Browse items in the campus marketplace'],
                    ['path' => 'images/projects/campusmart/03-item.webp', 'caption' => 'Item details'],
                    ['path' => 'images/projects/campusmart/04-store.webp', 'caption' => 'Seller storefront'],
                    ['path' => 'images/projects/campusmart/05-post.webp', 'caption' => 'Posting a new listing'],
                    ['path' => 'images/projects/campusmart/06-seller_hub.webp', 'caption' => 'Seller Hub with listing moderation status'],
                    ['path' => 'images/projects/campusmart/07-cart.webp', 'caption' => 'Shopping cart and checkout'],
                    ['path' => 'images/projects/campusmart/08-payments.webp', 'caption' => 'GCash and cash-on-delivery payment records'],
                    ['path' => 'images/projects/campusmart/09-donate.webp', 'caption' => 'Donation E-Drive'],
                ],
                'event_title' => 'At the 3rd MCC Multidisciplinary Research Congress',
                'event_summary' => 'I presented MCC Campus Mart as presenting author in the podium presentation, student '
                    .'category, of the 3rd MCC Multidisciplinary Research Congress, themed "One Mandaue, Shared Knowledge: '
                    .'Advancing Research for Inclusive Growth and Sustainable Communities". I walked the panel through the '
                    .'problem, the live platform and how every listing is moderated before it goes up, then took their '
                    .'questions. The paper went on to win Best Abstract Paper and 1st Placer, Podium Presentation.',
                'photos' => [
                    ['path' => 'images/projects/campusmart/photos/presenting.webp', 'caption' => 'Presenting MCC Campus Mart at the 3rd MCC Multidisciplinary Research Congress'],
                    ['path' => 'images/projects/campusmart/photos/podium-presentation.webp', 'caption' => 'Podium presentation, student category'],
                    ['path' => 'images/projects/campusmart/photos/podium.webp', 'caption' => 'On the podium'],
                    ['path' => 'images/projects/campusmart/photos/closing.webp', 'caption' => 'Closing slide: a marketplace that stays on campus'],
                    ['path' => 'images/projects/campusmart/photos/awarding.webp', 'caption' => 'Receiving the certificate of recognition from the judges'],
                    ['path' => 'images/projects/campusmart/photos/certificates.webp', 'caption' => 'Certificates of recognition and medals from the congress'],
                ],
                'live_url' => 'https://campusmart.freepage.cc',
                'repo_url' => null,
                'is_featured' => true,
            ],
            [
                'title' => 'HUBDROP',
                'summary' => 'A localized, secure parcel drop-off box system for the modern Filipino lifestyle.',
                'role' => 'Project Manager: pitch deck, cost estimates & value proposition',
                'status' => '~~Hackathon pitch~~ Concept · In development',
                'awards' => [
                    '1st Placer, Panagtagbo: InnovFest 2026 Core Cebu Hackathon by the PhilDev S&T Foundation, co-sponsored by Wells Fargo Philippines (June 26, 2026)',
                ],
                'description' => 'HubDrop was built for Panagtagbo: InnovFest 2026, the Core Cebu Hackathon 2026 organised by the '
                    .'PhilDev S&T Foundation and co-sponsored by Wells Fargo Philippines, held at the University of the '
                    ."Philippines Cebu.\n\n"
                    .'HubDrop is a community-level, secure parcel drop-off system for people who are rarely home when '
                    .'couriers arrive: graveyard-shift BPO workers who are asleep during the 8 AM to 5 PM delivery window, college '
                    .'students in class all day, and self-employed people out in the field. Today they lean on neighbours and '
                    .'friends, an informal arrangement that is unreliable and awkward to ask for, and parcels end up returned, left '
                    ."at the door or lost.\n\n"
                    .'HubDrop turns trusted community landmarks, such as sari-sari stores and eateries, into partner drop-off '
                    .'points. At checkout on Shopee, Lazada or TikTok Shop, the shopper enters the nearest HubDrop location as '
                    .'their shipping address. The partner takes the courier\'s call, receives the parcel, pays any COD on the '
                    .'customer\'s behalf, logs it in the HubDrop Operator app with a photo of the sealed parcel as proof, and '
                    .'prints a HubDrop waybill. The customer then gets a push notification with a unique QR code and reference '
                    ."number, and can collect at any hour by showing the QR code and settling any storage fee or COD balance.\n\n"
                    .'The business runs on per-parcel service fees (₱29 per parcel, ₱15 for each additional parcel and ₱5 per '
                    .'overdue day) and a ₱15,500 franchise bundle for partners: the HubDrop system, an Android phone, a Bluetooth '
                    .'thermal printer, the parcel box, QR label stickers and signage. We designed the customer and operator app '
                    ."flows as wireframes and benchmarked HubDrop against QUBE Lockers, MBOX Drop, mall lockers and neighbour hand-offs.\n\n"
                    .'Built by MCC Cyber Sentinels (Group 7) of Mandaue City College. As Project Manager, I led the team '
                    .'and created the pitch deck, cost estimates and value proposition. HubDrop is still a concept, and we '
                    .'are currently developing it into a working product.',
                'tech_stack' => null,
                'image_path' => 'images/projects/hubdrop/01-cover.webp',
                'gallery' => [
                    ['path' => 'images/projects/hubdrop/01-cover.webp', 'caption' => 'Pitch deck cover, Panagtagbo: InnovFest 2026'],
                    ['path' => 'images/projects/hubdrop/02-problem.webp', 'caption' => 'The problem: who gets left behind every delivery day'],
                    ['path' => 'images/projects/hubdrop/03-how-it-works.webp', 'caption' => 'How it works in four steps'],
                    ['path' => 'images/projects/hubdrop/04-wireframe-receiver.webp', 'caption' => 'App wireframe: home, set address, confirm and pay COD'],
                    ['path' => 'images/projects/hubdrop/05-wireframe-claim.webp', 'caption' => 'App wireframe: QR notification, claim parcel, partner operator app'],
                    ['path' => 'images/projects/hubdrop/06-full-flow.webp', 'caption' => 'Full flow: receiver, HubDrop partner and parcel release'],
                    ['path' => 'images/projects/hubdrop/07-business-model.webp', 'caption' => 'Business model: revenue streams, key activities and resources'],
                    ['path' => 'images/projects/hubdrop/08-franchising.webp', 'caption' => 'Franchise bundle and revenue projection'],
                    ['path' => 'images/projects/hubdrop/09-market-validation.webp', 'caption' => 'Market validation'],
                    ['path' => 'images/projects/hubdrop/10-competitors.webp', 'caption' => 'Competitor analysis'],
                ],
                'event_title' => 'Five days at Panagtagbo: InnovFest 2026',
                'event_summary' => 'Over five days at UP Cebu, our team took HubDrop from a problem we had all lived through '
                    .'to a pitch-ready product. We interviewed students and BPO night-shift workers to confirm that missed '
                    .'deliveries were a real, shared frustration, then worked the idea through with PhilDev mentors. On Day 3 '
                    .'we put our value proposition in front of mentors and fellow teams and sharpened it from their feedback. '
                    .'From there we built the business model, the franchise costing and the app wireframes, and on the final '
                    .'day I pitched HubDrop to the panel of judges and brought home a prize for MCC Cyber Sentinels.',
                'photos' => [
                    ['path' => 'images/projects/hubdrop/photos/working-session.webp', 'caption' => 'Working through the idea with a mentor'],
                    ['path' => 'images/projects/hubdrop/photos/day3-mentoring.webp', 'caption' => 'Day 3 at the AS Conference Hall, UP Cebu: validating our value proposition'],
                    ['path' => 'images/projects/hubdrop/photos/open-forum.webp', 'caption' => 'Open forum during the hackathon'],
                    ['path' => 'images/projects/hubdrop/photos/pitch.webp', 'caption' => 'Pitching HubDrop to the panel'],
                    ['path' => 'images/projects/hubdrop/photos/winners-stage.webp', 'caption' => 'MCC Cyber Sentinels on stage at the awarding'],
                    ['path' => 'images/projects/hubdrop/photos/team-prize.webp', 'caption' => 'The team with our plaques and prize'],
                    ['path' => 'images/projects/hubdrop/photos/prize.webp', 'caption' => 'With the plaque and prize'],
                ],
                'live_url' => null,
                'repo_url' => null,
                'is_featured' => true,
            ],
        ];

        foreach ($projects as $index => $project) {
            Project::create($project + [
                'slug' => Str::slug($project['title']),
                'sort_order' => $index,
            ]);
        }

        $skills = [
            'Programming' => ['JavaScript', 'HTML5', 'CSS', 'PHP', 'React', 'Laravel', 'Inertia'],
            'Back-end & Database' => ['MySQL'],
            'UI/UX, Design & Prototyping' => ['Figma', 'Canva', 'Adobe Illustrator'],
            'Developer Tools' => ['Git/GitHub', 'VS Code', 'Claude Code'],
        ];

        $order = 0;
        foreach ($skills as $category => $names) {
            foreach ($names as $name) {
                Skill::create([
                    'name' => $name,
                    'category' => $category,
                    'sort_order' => $order++,
                ]);
            }
        }

        $experiences = [
            ['type' => 'leadership', 'title' => 'Senator, Chair — Committee on Gender & Development',
                'organization' => 'MCC Supreme Student Council (MCC-SSC)', 'location' => 'Mandaue City College',
                'started_at' => '2026-01-01', 'ended_at' => '2027-01-31',
                'description' => 'Chaired the Committee on Gender and Development, leading student welfare and minority-concern '
                    .'initiatives and inclusivity campaigns across the student body (PAKIGHIMAMAT 2025, MCC Student\'s Day 2026, PANAGTAPOK 2026).'],
            ['type' => 'leadership', 'title' => 'Chief Executive Secretary of the Council',
                'organization' => 'MCC Supreme Student Council (MCC-SSC)', 'location' => 'Mandaue City College',
                'started_at' => '2024-10-01', 'ended_at' => '2026-01-31',
                'description' => "• Served as liaison between MCC-SSC and Cebuana Lhuillier Insurance, coordinating onboarding records for 2,185 students to ensure accurate and timely submission for student coverage.\n"
                    ."• Managed official council records and meeting minutes, and compiled semestral reports of minutes and executive orders for the SSC President's review.\n"
                    .'• Represented the MCC-SSC as official spokesperson, communicating council decisions to the student body and external stakeholders.'],

            ['type' => 'education', 'title' => 'Bachelor of Science in Information Technology', 'organization' => 'Mandaue City College',
                'location' => 'Mandaue City, Cebu', 'started_at' => '2023-09-01', 'ended_at' => null,
                'description' => 'Capstone/Research of the Year 2026 — School of Technology IT Department.'],
            ['type' => 'education', 'title' => 'Senior High School — STEM Strand', 'organization' => 'Colegio de la Inmaculada Concepcion-Mandaue',
                'location' => 'Tipolo, Mandaue City', 'started_at' => '2018-06-01', 'ended_at' => '2020-05-31',
                'description' => 'Science, Technology, Engineering and Mathematics Strand.'],

            ['type' => 'training', 'title' => 'GFG TESDA Cyber Threat Monitoring and Analysis Level I', 'organization' => 'Oakridge IT Center II',
                'location' => 'Mandaue City', 'started_at' => '2026-05-19', 'ended_at' => '2026-05-19', 'description' => null],
            ['type' => 'training', 'title' => 'MCC-SSC Leadership Training Boot Camp', 'organization' => 'Mandaue City College',
                'location' => 'Mandaue City', 'started_at' => '2026-04-26', 'ended_at' => '2026-04-26', 'description' => null],
            ['type' => 'training', 'title' => 'CORE Talent Accelerator', 'organization' => 'PhilDev Foundation & Wells Fargo',
                'location' => 'Pacific Mall, Mandaue City, Cebu', 'started_at' => '2026-03-05', 'ended_at' => '2026-03-12',
                'description' => "Certificates of Completion:\n"
                    ."• Technopreneurship Mindset and Project Management — March 12, 2026\n"
                    ."• Design Thinking — March 11, 2026\n"
                    .'• Leadership and Communications — March 10, 2026'],
        ];

        foreach ($experiences as $experience) {
            Experience::create($experience);
        }
    }
}
