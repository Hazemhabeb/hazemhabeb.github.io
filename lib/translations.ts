export type Dict = Record<string, string>

export const en: Dict = {
  // Nav
  'nav.name': 'Hazem Habeb',
  'nav.overview': 'Overview',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.contact': 'Contact',
  'nav.hire': 'Hire me',

  // Hero
  'hero.headline': 'Hazem Habeb.',
  'hero.sub': 'The iOS engineer who ships apps that feel native.',
  'hero.cta': 'See the work',

  // Highlights
  'highlights.heading': 'Get the highlights.',
  'h.award.chip': 'Award-winning apps',
  'h.award.headline': 'Best Mobile App.\nAustralian Web Industry Awards 2023.',
  'h.award.sub': 'Crunchr — an offline-first OCR receipt scanner built for privacy-conscious users — took home the top prize at Australia\'s premier web industry awards.',
  'h.countries.chip': 'Shipped to 4 countries',
  'h.countries.headline': 'Egypt. Australia.\nSaudi Arabia. Iraq.',
  'h.countries.sub': 'Production apps in four markets, each with its own compliance requirements, UX expectations, and language needs.',
  'h.swiftui.chip': 'Modern SwiftUI',
  'h.swiftui.headline': 'SwiftUI-first,\nfrom day one.',
  'h.swiftui.sub': 'MVVM, Combine, async/await — the full modern stack, applied pragmatically in apps that users actually open every day.',
  'h.rtl.chip': 'Bilingual & RTL',
  'h.rtl.headline': 'Arabic as a\nfirst-class citizen.',
  'h.rtl.sub': 'Full right-to-left support, localized UX, and bilingual codebases that feel native in both directions — not an afterthought.',
  'h.migration.chip': 'Legacy migrations',
  'h.migration.headline': 'Old code,\nnew life.',
  'h.migration.sub': 'Migrated complete Objective-C codebases to Swift and UIKit apps to SwiftUI, adding CI/CD and TDD practices along the way.',
  'h.arch.chip': 'Clean architecture',
  'h.arch.headline': 'Code that survives\na team change.',
  'h.arch.sub': 'MVVM+Coordinator, dependency injection, testable ViewModels — architecture that lets any iOS developer read, extend, and ship with confidence.',

  // About
  'about.headline': 'Built for every pocket.',
  'about.p1': 'I\'m a freelance iOS engineer based in Egypt. For over eight years I\'ve been shipping apps that feel like they were designed by Apple — for clients across Egypt, Australia, Saudi Arabia, Iraq, the UAE, and Denmark.',
  'about.p2': 'I specialize in SwiftUI and clean MVVM architecture. I care about three things: code a teammate can read at 9pm, apps that are fast on a three-year-old iPhone, and UX that feels calm and purposeful. I\'m fluent in English and Arabic, and I bring that to every product I touch.',

  // Stat
  'stat.number': '20+',
  'stat.label': 'apps shipped.',
  'stat.sub1': '6 countries',
  'stat.sub2': '8+ years',
  'stat.sub3': '1 award',

  // Projects
  'projects.headline': '20+ apps. Six countries.\nOne obsession with craft.',
  'projects.app_store': 'App Store \u2197',
  'projects.award_badge': '\uD83C\uDFC6  Best Mobile App \u00B7 AU Web Awards 2023',

  // Closer look
  'closer.headline': 'Take a closer look\nat how I work.',
  'closer.tab.arch': 'Architecture',
  'closer.tab.testing': 'Testing',
  'closer.tab.net': 'Networking',
  'closer.tab.data': 'Data',
  'closer.tab.rtl': 'Arabic & RTL',
  'closer.arch.desc': 'I default to MVVM with a Coordinator for navigation, building pure ViewModels with zero UIKit imports. On larger codebases I reach for MVVM+Coordinator or Clean Swift — whatever gives the next engineer the clearest reading path.',
  'closer.testing.desc': 'XCTest for unit tests, XCUITest for critical user flows. I write tests before I ship, not after I debug. TDD on ViewModels and use-case logic; integration tests on API clients and repositories.',
  'closer.net.desc': 'GraphQL with Apollo for structured APIs, URLSession with async/await for REST, Socket.IO where realtime matters. All network code sits behind a protocol, so swapping transport is a one-file change.',
  'closer.data.desc': 'Firebase for auth and realtime sync, Realm for offline-first experiences, CoreData when the data model is complex. I pick the tool the product needs, not the one I\'m most comfortable with.',
  'closer.rtl.desc': 'SwiftUI\'s layout engine handles RTL naturally — when you design for it from the start. I build bilingual apps where Arabic is a first-class feature: mirror-aware layouts, right-to-left navigation stacks, and Arabic typography sized to feel native.',

  // Experience
  'exp.headline': 'Eight years on iOS.\nStill shipping.',
  'exp.role1.title': 'Senior iOS Engineer',
  'exp.role1.company': 'Creatio',
  'exp.role1.period': 'Jul 2024 \u2014 Present',
  'exp.role1.b1': 'Shipped Crunchr (Best Mobile App, AU Web Awards 2023), The Man Walk, and LocalWalks using SwiftUI, GraphQL, and Apollo.',
  'exp.role1.b2': 'Managed CI/CD pipelines, Sentry monitoring, and XCUITest coverage across three production apps.',
  'exp.role1.b3': 'Integrated payment, social login, and push notification APIs; applied VIPER alongside MVVM on complex modules.',

  'exp.role2.title': 'Senior iOS Engineer',
  'exp.role2.company': 'RPMANETWORKS',
  'exp.role2.period': 'Jan 2023 \u2014 Jul 2024',
  'exp.role2.b1': 'Developed drugGPS — a medication tracking app for patients and clinicians with BLE medical device connectivity.',
  'exp.role2.b2': 'Built dose tracking and error-prevention UI; secured offline data handling with Realm and Keychain.',
  'exp.role2.b3': 'Automated delivery with Jenkins, SwiftLint, and Fastlane; architected with MVVM and VIPER.',

  'exp.role3.title': 'Senior iOS Engineer',
  'exp.role3.company': 'Creative Advanced Technologies',
  'exp.role3.period': 'Nov 2021 \u2014 Jan 2023',
  'exp.role3.b1': 'Maintained and enhanced Link \u2014 the official app for Earthlink, Iraq\u2019s largest ISP.',
  'exp.role3.b2': 'Refactored legacy Objective-C codebase to Swift and SwiftUI; introduced CI and TDD practices.',
  'exp.role3.b3': 'Re-architected for scalability using MVVM, Dependency Injection, Camera API, and Socket.IO.',

  'exp.role4.title': 'Senior Mobile Developer',
  'exp.role4.company': 'RPMANETWORKS',
  'exp.role4.period': 'Oct 2020 \u2014 Nov 2021',
  'exp.role4.b1': 'Built and maintained e-commerce apps for iOS and Android using MVC and MVVM.',
  'exp.role4.b2': 'Integrated PayFort, PayTabs, and Telr payment gateways; added social login via Facebook, Google, and Apple.',
  'exp.role4.b3': 'Improved performance through profiling and added push notification infrastructure.',

  'exp.role5.title': 'Senior Mobile Developer',
  'exp.role5.company': 'Fnoon Company',
  'exp.role5.period': 'Jan 2020 \u2014 Oct 2020',
  'exp.role5.b1': 'Built iOS e-commerce apps with full payment integration (PayFort, PayTabs, Telr).',
  'exp.role5.b2': 'Implemented social login (Facebook, Twitter, Google, Apple) and push notifications.',
  'exp.role5.b3': 'Used AVFoundation and MPMediaPlayer for media; profiled and fixed memory leaks.',

  'exp.role6.title': 'Mobile Developer',
  'exp.role6.company': 'Digital Crafts',
  'exp.role6.period': 'Jun 2018 \u2014 Jan 2020',
  'exp.role6.b1': 'Designed and developed apps with real-time location and delivery features for Egyptian clients.',
  'exp.role6.b2': 'Built an on-demand delivery app that reached 10,000+ downloads on the App Store in Egypt.',
  'exp.role6.b3': 'Integrated Google Maps, Firebase Realtime Database, and push notifications; managed App Store distribution.',

  // Tech Stack
  'tech.headline': 'The tools I reach for.',

  // Writing
  'writing.headline': 'Put into words.',
  'writing.read': 'Read on Medium \u2197',

  // Comparison
  'cmp.headline': 'Freelance with me\nvs hiring full-time.',
  'cmp.freelance.title': 'Freelance with me',
  'cmp.freelance.price': 'Per project',
  'cmp.fulltime.title': 'Hiring full-time',
  'cmp.fulltime.price': 'Monthly salary',
  'cmp.i.speed': 'Fast turnaround',
  'cmp.i.specialist': 'Specialized iOS depth',
  'cmp.i.nooverhead': 'No onboarding overhead',
  'cmp.i.bilingual': 'English + Arabic',
  'cmp.i.flexible': 'Flexible scope & hours',
  'cmp.i.fixed': 'Predictable monthly cost',
  'cmp.i.longterm': 'Long-term team integration',
  'cmp.i.systems': 'Access to internal systems',

  // Contact
  'contact.headline': 'Let\'s build something\npeople want.',
  'contact.sub': 'I take freelance iOS projects — greenfield SwiftUI apps, legacy UIKit migrations, App Store launches, and performance audits. Drop me a line.',
  'contact.available': 'Available for new projects',
  'contact.email_cta': 'hazemhabeb94@gmail.com',

  // Footer
  'footer.col1': 'Work',
  'footer.col2': 'Writing',
  'footer.col3': 'Connect',
  'footer.projects': 'Projects',
  'footer.experience': 'Experience',
  'footer.contact': 'Contact',
  'footer.articles': 'All articles',
  'footer.github': 'GitHub',
  'footer.linkedin': 'LinkedIn',
  'footer.medium': 'Medium',
  'footer.email': 'Email',
  'footer.copy': '\u00A9 2026 Hazem Habeb. All rights reserved.',
  'footer.lang_en': 'EN',
  'footer.lang_ar': 'AR',
}

export const ar: Dict = {
  // Nav
  'nav.name': '\u062D\u0627\u0632\u0645 \u062D\u0628\u064A\u0628',
  'nav.overview': '\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629',
  'nav.projects': '\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639',
  'nav.experience': '\u0627\u0644\u062E\u0628\u0631\u0629',
  'nav.contact': '\u062A\u0648\u0627\u0635\u0644',
  'nav.hire': '\u0648\u0638\u0651\u0641\u0646\u064A',

  // Hero
  'hero.headline': '\u062D\u0627\u0632\u0645 \u062D\u0628\u064A\u0628.',
  'hero.sub': '\u0645\u0647\u0646\u062F\u0633 iOS \u064A\u0635\u0646\u0639 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u062A\u0634\u0639\u0631 \u0648\u0643\u0623\u0646\u0647\u0627 \u0645\u0646 Apple.',
  'hero.cta': '\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0623\u0639\u0645\u0627\u0644',

  // Highlights
  'highlights.heading': '\u0623\u0628\u0631\u0632 \u0645\u0627 \u064A\u0645\u064A\u0632\u0646\u064A.',
  'h.award.chip': '\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u062D\u0627\u0626\u0632\u0629 \u0639\u0644\u0649 \u062C\u0648\u0627\u0626\u0632',
  'h.award.headline': '\u0623\u0641\u0636\u0644 \u062A\u0637\u0628\u064A\u0642 \u062C\u0648\u0627\u0644.\n\u062C\u0648\u0627\u0626\u0632 \u0635\u0646\u0627\u0639\u0629 \u0627\u0644\u0648\u064A\u0628 \u0627\u0644\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0629 2023.',
  'h.award.sub': '\u062A\u0637\u0628\u064A\u0642 Crunchr \u0644\u0645\u0633\u062D \u0627\u0644\u0625\u064A\u0635\u0627\u0644\u0627\u062A \u064A\u0639\u0645\u0644 \u0628\u062F\u0648\u0646 \u0627\u062A\u0635\u0627\u0644 \u0641\u0627\u0632 \u0628\u0627\u0644\u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u0623\u0648\u0644\u0649.',
  'h.countries.chip': '\u0623\u064F\u0637\u0644\u0642 \u0641\u064A 6 \u062F\u0648\u0644',
  'h.countries.headline': '\u0645\u0635\u0631. \u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627.\n\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629. \u0627\u0644\u0639\u0631\u0627\u0642. \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A. \u0627\u0644\u062F\u0646\u0645\u0627\u0631\u0643.',
  'h.countries.sub': '\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0625\u0646\u062A\u0627\u062C\u064A\u0629 \u0641\u064A \u0633\u062A\u0629 \u0623\u0633\u0648\u0627\u0642 \u0628\u0645\u062A\u0637\u0644\u0628\u0627\u062A\u0647\u0627 \u0648\u0644\u063A\u062A\u0647\u0627 \u0648\u062A\u0648\u0642\u0639\u0627\u062A \u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0647\u0627.',
  'h.swiftui.chip': 'SwiftUI \u0627\u0644\u062D\u062F\u064A\u062B',
  'h.swiftui.headline': 'SwiftUI \u0623\u0648\u0644\u0627\u064B,\n\u0645\u0646\u0630 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0623\u0648\u0644.',
  'h.swiftui.sub': 'MVVM \u0648Combine \u0648async/await \u2014 \u0627\u0644\u0645\u0646\u0638\u0648\u0645\u0629 \u0627\u0644\u062D\u062F\u064A\u062B\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0645\u0637\u0628\u0651\u0642\u0629 \u0628\u0634\u0643\u0644 \u0639\u0645\u0644\u064A.',
  'h.rtl.chip': '\u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0644\u063A\u0629 \u0648RTL',
  'h.rtl.headline': '\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0643\u0645\u0648\u0627\u0637\u0646\n\u0645\u0646 \u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0623\u0648\u0644\u0649.',
  'h.rtl.sub': '\u062F\u0639\u0645 \u0643\u0627\u0645\u0644 \u0644\u0644\u0627\u062A\u062C\u0627\u0647 \u0645\u0646 \u0627\u0644\u064A\u0645\u064A\u0646 \u0625\u0644\u0649 \u0627\u0644\u064A\u0633\u0627\u0631 \u0648\u0642\u0648\u0627\u0639\u062F \u0643\u0648\u062F \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0644\u063A\u0629 \u0644\u0627 \u062A\u0628\u062F\u0648 \u0643\u0625\u0636\u0627\u0641\u0629 \u062B\u0627\u0646\u0648\u064A\u0629.',
  'h.migration.chip': '\u062A\u0631\u062D\u064A\u0644 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0642\u062F\u064A\u0645',
  'h.migration.headline': '\u0643\u0648\u062F \u0642\u062F\u064A\u0645,\n\u062D\u064A\u0627\u0629 \u062C\u062F\u064A\u062F\u0629.',
  'h.migration.sub': '\u062A\u0631\u062D\u064A\u0644 \u0642\u0648\u0627\u0639\u062F \u0643\u0648\u062F Objective-C \u0643\u0627\u0645\u0644\u0629 \u0625\u0644\u0649 Swift \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A UIKit \u0625\u0644\u0649 SwiftUI.',
  'h.arch.chip': '\u0647\u0646\u062F\u0633\u0629 \u0646\u0638\u064A\u0641\u0629',
  'h.arch.headline': '\u0643\u0648\u062F \u064A\u0635\u0645\u062F \u0623\u0645\u0627\u0645\n\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0641\u0631\u064A\u0642.',
  'h.arch.sub': 'MVVM+Coordinator \u0648\u062D\u0642\u0646 \u0627\u0644\u062A\u0628\u0639\u064A\u0627\u062A \u0648ViewModels \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0627\u062E\u062A\u0628\u0627\u0631.',

  // About
  'about.headline': '\u0645\u0635\u0645\u0651\u0645 \u0644\u0643\u0644 \u062C\u064A\u0628.',
  'about.p1': '\u0623\u0646\u0627 \u0645\u0647\u0646\u062F\u0633 iOS \u0645\u0633\u062A\u0642\u0644 \u0645\u0642\u064A\u0645 \u0641\u064A \u0645\u0635\u0631. \u0644\u0623\u0643\u062B\u0631 \u0645\u0646 \u062B\u0645\u0627\u0646\u064A \u0633\u0646\u0648\u0627\u062A \u0648\u0623\u0646\u0627 \u0623\u064F\u0637\u0644\u0642 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0645\u0635\u0631 \u0648\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627 \u0648\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0627\u0644\u0639\u0631\u0627\u0642 \u0648\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u062F\u0646\u0645\u0627\u0631\u0643.',
  'about.p2': '\u0623\u062A\u062E\u0635\u0635 \u0641\u064A SwiftUI \u0648\u0647\u0646\u062F\u0633\u0629 MVVM. \u0623\u0647\u062A\u0645 \u0628\u062B\u0644\u0627\u062B\u0629 \u0623\u0634\u064A\u0627\u0621: \u0643\u0648\u062F \u064A\u0633\u062A\u0637\u064A\u0639 \u0632\u0645\u064A\u0644\u064A \u0642\u0631\u0627\u0621\u062A\u0647 \u0641\u064A \u0627\u0644\u062A\u0627\u0633\u0639\u0629 \u0645\u0633\u0627\u0621\u064B, \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0639\u0644\u0649 iPhone \u0639\u0645\u0631\u0647 \u062B\u0644\u0627\u062B \u0633\u0646\u0648\u0627\u062A, \u0648\u062A\u062C\u0631\u0628\u0629 \u0645\u0633\u062A\u062E\u062F\u0645 \u0647\u0627\u062F\u0626\u0629.',

  // Stat
  'stat.number': '+\u0662\u0660',
  'stat.label': '\u062A\u0637\u0628\u064A\u0642 \u0623\u064F\u0637\u0644\u0642.',
  'stat.sub1': '\u0666 \u062F\u0648\u0644',
  'stat.sub2': '\u0668+ \u0633\u0646\u0648\u0627\u062A',
  'stat.sub3': '\u062C\u0627\u0626\u0632\u0629',

  // Projects
  'projects.headline': '+\u0662\u0660 \u062A\u0637\u0628\u064A\u0642. \u0633\u062A \u062F\u0648\u0644.\n\u0647\u0648\u0633 \u0648\u0627\u062D\u062F \u0628\u0627\u0644\u062D\u0631\u0641\u0629.',
  'projects.app_store': 'App Store \u2197',
  'projects.award_badge': '\uD83C\uDFC6  \u0623\u0641\u0636\u0644 \u062A\u0637\u0628\u064A\u0642 \u062C\u0648\u0627\u0644 \u00B7 \u062C\u0648\u0627\u0626\u0632 \u0648\u064A\u0628 2023',

  // Closer look
  'closer.headline': '\u0646\u0638\u0631\u0629 \u0623\u0642\u0631\u0628\n\u0639\u0644\u0649 \u0637\u0631\u064A\u0642\u0629 \u0639\u0645\u0644\u064A.',
  'closer.tab.arch': '\u0627\u0644\u0647\u0646\u062F\u0633\u0629',
  'closer.tab.testing': '\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631',
  'closer.tab.net': '\u0627\u0644\u0634\u0628\u0643\u0627\u062A',
  'closer.tab.data': '\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A',
  'closer.tab.rtl': '\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648RTL',
  'closer.arch.desc': '\u0623\u0639\u062A\u0645\u062F \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0627\u064B \u0639\u0644\u0649 MVVM \u0645\u0639 Coordinator \u0644\u0644\u062A\u0646\u0642\u0644 \u0628\u0628\u0646\u0627\u0621 ViewModels \u0646\u0642\u064A\u0629 \u062E\u0627\u0644\u064A\u0629 \u0645\u0646 UIKit.',
  'closer.testing.desc': 'XCTest \u0644\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0648\u062D\u062F\u064A\u0629 \u0648XCUITest \u0644\u0644\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u062D\u0631\u062C\u0629. \u0623\u0643\u062A\u0628 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0625\u0637\u0644\u0627\u0642 \u0644\u0627 \u0628\u0639\u062F\u0647.',
  'closer.net.desc': 'GraphQL \u0645\u0639 Apollo \u0648URLSession \u0645\u0639 async/await \u0648Socket.IO \u062D\u064A\u062B \u064A\u0647\u0645 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0641\u0639\u0644\u064A.',
  'closer.data.desc': 'Firebase \u0644\u0644\u0645\u0635\u0627\u062F\u0642\u0629 \u0648Realm \u0644\u062A\u062C\u0627\u0631\u0628 offline-first \u0648CoreData \u0644\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0639\u0642\u062F\u0629.',
  'closer.rtl.desc': '\u0645\u062D\u0631\u0643 \u062A\u062E\u0637\u064A\u0637 SwiftUI \u064A\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 RTL \u0628\u0634\u0643\u0644 \u0637\u0628\u064A\u0639\u064A \u062D\u064A\u0646 \u062A\u0635\u0645\u0645 \u0644\u0647 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629.',

  // Experience
  'exp.headline': '\u062B\u0645\u0627\u0646\u064A \u0633\u0646\u0648\u0627\u062A \u0639\u0644\u0649 iOS.\n\u0645\u0627 \u0632\u0644\u062A \u0623\u064F\u0637\u0644\u0642.',
  'exp.role1.title': '\u0645\u0647\u0646\u062F\u0633 iOS \u0623\u0648\u0644',
  'exp.role1.company': 'Creatio',
  'exp.role1.period': '\u064A\u0648\u0644\u064A\u0648 2024 \u2014 \u0627\u0644\u0622\u0646',
  'exp.role1.b1': '\u0623\u0637\u0644\u0642\u062A Crunchr (\u0623\u0641\u0636\u0644 \u062A\u0637\u0628\u064A\u0642 \u062C\u0648\u0627\u0644 2023) \u0648The Man Walk \u0648LocalWalks \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 SwiftUI \u0648GraphQL.',
  'exp.role1.b2': '\u0623\u062F\u0631\u062A \u0645\u0633\u0627\u0631\u0627\u062A CI/CD \u0648\u0645\u0631\u0627\u0642\u0628\u0629 Sentry \u0648\u063A\u0637\u0627\u0621 XCUITest \u0639\u0628\u0631 \u062B\u0644\u0627\u062B\u0629 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0625\u0646\u062A\u0627\u062C\u064A\u0629.',
  'exp.role1.b3': '\u062F\u0645\u062C\u062A APIs \u0627\u0644\u062F\u0641\u0639 \u0648\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A\u061B \u0637\u0628\u0651\u0642\u062A VIPER \u0625\u0644\u0649 \u062C\u0627\u0646\u0628 MVVM.',

  'exp.role2.title': '\u0645\u0647\u0646\u062F\u0633 iOS \u0623\u0648\u0644',
  'exp.role2.company': 'RPMANETWORKS',
  'exp.role2.period': '\u064A\u0646\u0627\u064A\u0631 2023 \u2014 \u064A\u0648\u0644\u064A\u0648 2024',
  'exp.role2.b1': '\u0637\u0648\u0651\u0631\u062A drugGPS \u2014 \u062A\u0637\u0628\u064A\u0642 \u062A\u062A\u0628\u0639 \u0627\u0644\u062F\u0648\u0627\u0621 \u0644\u0644\u0645\u0631\u0636\u0649 \u0648\u0627\u0644\u0623\u0637\u0628\u0627\u0621 \u0628\u0627\u062A\u0635\u0627\u0644 BLE \u0628\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0637\u0628\u064A\u0629.',
  'exp.role2.b2': '\u0628\u0646\u064A\u062A \u0648\u0627\u062C\u0647\u0629 \u062A\u062A\u0628\u0639 \u0627\u0644\u062C\u0631\u0639\u0627\u062A\u061B \u0636\u0645\u0646\u062A \u062A\u062E\u0632\u064A\u0646 \u0622\u0645\u0646 \u0628\u0644\u0627 \u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 Realm \u0648Keychain.',
  'exp.role2.b3': '\u0623\u062A\u0645\u062A\u062A \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0628\u0640 Jenkins \u0648SwiftLint \u0648Fastlane\u061B \u0635\u0645\u0651\u0645\u062A \u0628\u0646\u064A\u0629 MVVM \u0648VIPER.',

  'exp.role3.title': '\u0645\u0647\u0646\u062F\u0633 iOS \u0623\u0648\u0644',
  'exp.role3.company': 'Creative Advanced Technologies',
  'exp.role3.period': '\u0646\u0648\u0641\u0645\u0628\u0631 2021 \u2014 \u064A\u0646\u0627\u064A\u0631 2023',
  'exp.role3.b1': '\u0635\u0646\u062A \u0648\u0637\u0648\u0651\u0631\u062A Link \u2014 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0634\u0631\u0643\u0629 Earthlink \u0623\u0643\u0628\u0631 \u0645\u0632\u0648\u062F\u064A \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u064A \u0627\u0644\u0639\u0631\u0627\u0642.',
  'exp.role3.b2': '\u0623\u0639\u062F\u062A \u0647\u064A\u0643\u0644\u0629 \u0643\u0648\u062F Objective-C \u0648\u0646\u0642\u0644\u062A\u0647 \u0625\u0644\u0649 Swift \u0648SwiftUI\u061B \u0637\u0628\u0651\u0642\u062A CI \u0648TDD \u0643\u0627\u0645\u0644\u064A\u0646.',
  'exp.role3.b3': '\u0623\u0639\u062F\u062A \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A \u0644\u0644\u062A\u0648\u0633\u0639 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 MVVM \u0648\u062D\u0642\u0646 \u0627\u0644\u062A\u0628\u0639\u064A\u0627\u062A \u0648Socket.IO.',

  'exp.role4.title': '\u0645\u0637\u0648\u0651\u0631 \u0645\u0648\u0628\u0627\u064A\u0644 \u0623\u0648\u0644',
  'exp.role4.company': 'RPMANETWORKS',
  'exp.role4.period': '\u0623\u0643\u062A\u0648\u0628\u0631 2020 \u2014 \u0646\u0648\u0641\u0645\u0628\u0631 2021',
  'exp.role4.b1': '\u0628\u0646\u064A\u062A \u0648\u0635\u0646\u062A \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u062A\u062C\u0627\u0631\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0644\u0640 iOS \u0648Android \u0628\u0646\u0645\u0637\u064A MVC \u0648MVVM.',
  'exp.role4.b2': '\u062F\u0645\u062C\u062A \u0628\u0648\u0627\u0628\u0627\u062A \u062F\u0641\u0639 PayFort \u0648PayTabs \u0648Telr\u061B \u0623\u0636\u0641\u062A \u062A\u0633\u062C\u064A\u0644 \u062F\u062E\u0648\u0644 \u0639\u0628\u0631 Facebook \u0648Google \u0648Apple.',
  'exp.role4.b3': '\u062D\u0633\u0651\u0646\u062A \u0627\u0644\u0623\u062F\u0627\u0621 \u0639\u0628\u0631 \u0627\u0644\u062A\u0646\u0645\u064A\u0637 \u0648\u0623\u0636\u0641\u062A \u0628\u0646\u064A\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0641\u0648\u0631\u064A\u0629.',

  'exp.role5.title': '\u0645\u0637\u0648\u0651\u0631 \u0645\u0648\u0628\u0627\u064A\u0644 \u0623\u0648\u0644',
  'exp.role5.company': 'Fnoon Company',
  'exp.role5.period': '\u064A\u0646\u0627\u064A\u0631 2020 \u2014 \u0623\u0643\u062A\u0648\u0628\u0631 2020',
  'exp.role5.b1': '\u0628\u0646\u064A\u062A \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u062A\u062C\u0627\u0631\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0644\u0640 iOS \u0645\u0639 \u062F\u0645\u062C \u0643\u0627\u0645\u0644 \u0644\u0628\u0648\u0627\u0628\u0627\u062A \u0627\u0644\u062F\u0641\u0639 (PayFort \u0648PayTabs \u0648Telr).',
  'exp.role5.b2': '\u0646\u0641\u0651\u0630\u062A \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0639\u0628\u0631 Facebook \u0648Twitter \u0648Google \u0648Apple.',
  'exp.role5.b3': '\u0627\u0633\u062A\u062E\u062F\u0645\u062A AVFoundation \u0648MPMediaPlayer \u0644\u0644\u0648\u0633\u0627\u0626\u0637\u061B \u0641\u062D\u0635\u062A \u062A\u0633\u0631\u0628\u0627\u062A \u0627\u0644\u0630\u0627\u0643\u0631\u0629.',

  'exp.role6.title': '\u0645\u0637\u0648\u0651\u0631 \u0645\u0648\u0628\u0627\u064A\u0644',
  'exp.role6.company': 'Digital Crafts',
  'exp.role6.period': '\u064A\u0648\u0646\u064A\u0648 2018 \u2014 \u064A\u0646\u0627\u064A\u0631 2020',
  'exp.role6.b1': '\u0635\u0645\u0651\u0645\u062A \u0648\u0637\u0648\u0651\u0631\u062A \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0628\u0645\u064A\u0632\u0627\u062A \u062A\u062A\u0628\u0639 \u0641\u0648\u0631\u064A \u0648\u062A\u0648\u0635\u064A\u0644 \u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0645\u0635\u0631.',
  'exp.role6.b2': '\u0628\u0646\u064A\u062A \u062A\u0637\u0628\u064A\u0642 \u062A\u0648\u0635\u064A\u0644 \u062D\u0642\u0642 \u0623\u0643\u062B\u0631 \u0645\u0646 10,000 \u062A\u0646\u0632\u064A\u0644 \u0639\u0644\u0649 App Store \u0641\u064A \u0645\u0635\u0631.',
  'exp.role6.b3': '\u062F\u0645\u062C\u062A Google Maps \u0648Firebase \u0648\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A\u061B \u0623\u062F\u0631\u062A \u062A\u0648\u0632\u064A\u0639 App Store.',

  // Tech Stack
  'tech.headline': '\u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u062A\u064A \u0623\u062B\u0642 \u0628\u0647\u0627.',

  // Writing
  'writing.headline': '\u0645\u0648\u062B\u0651\u0642 \u0628\u0627\u0644\u0643\u0644\u0645\u0627\u062A.',
  'writing.read': '\u0627\u0642\u0631\u0623 \u0639\u0644\u0649 Medium \u2197',

  // Comparison
  'cmp.headline': '\u0627\u0644\u0627\u0633\u062A\u0639\u0627\u0646\u0629 \u0628\u064A \u0645\u0633\u062A\u0642\u0644\u0627\u064B\n\u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u062A\u0648\u0638\u064A\u0641 \u0627\u0644\u062F\u0627\u0626\u0645.',
  'cmp.freelance.title': '\u0627\u0644\u0627\u0633\u062A\u0639\u0627\u0646\u0629 \u0628\u064A \u0645\u0633\u062A\u0642\u0644\u0627\u064B',
  'cmp.freelance.price': '\u0644\u0643\u0644 \u0645\u0634\u0631\u0648\u0639',
  'cmp.fulltime.title': '\u0627\u0644\u062A\u0648\u0638\u064A\u0641 \u0627\u0644\u062F\u0627\u0626\u0645',
  'cmp.fulltime.price': '\u0631\u0627\u062A\u0628 \u0634\u0647\u0631\u064A',
  'cmp.i.speed': '\u062A\u0633\u0644\u064A\u0645 \u0633\u0631\u064A\u0639',
  'cmp.i.specialist': '\u0639\u0645\u0642 \u0645\u062A\u062E\u0635\u0635 \u0641\u064A iOS',
  'cmp.i.nooverhead': '\u0644\u0627 \u062A\u0643\u0627\u0644\u064A\u0641 \u062A\u0623\u0647\u064A\u0644',
  'cmp.i.bilingual': '\u0639\u0631\u0628\u064A + \u0625\u0646\u062C\u0644\u064A\u0632\u064A',
  'cmp.i.flexible': '\u0646\u0637\u0627\u0642 \u0648\u0633\u0627\u0639\u0627\u062A \u0645\u0631\u0646\u0629',
  'cmp.i.fixed': '\u062A\u0643\u0644\u0641\u0629 \u0634\u0647\u0631\u064A\u0629 \u0645\u062A\u0648\u0642\u0639\u0629',
  'cmp.i.longterm': '\u062A\u0643\u0627\u0645\u0644 \u0637\u0648\u064A\u0644 \u0627\u0644\u0623\u0645\u062F \u0645\u0639 \u0627\u0644\u0641\u0631\u064A\u0642',
  'cmp.i.systems': '\u0648\u0635\u0648\u0644 \u0644\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629',

  // Contact
  'contact.headline': '\u0644\u0646\u0628\u0646\u064A \u0634\u064A\u0626\u0627\u064B\n\u064A\u0631\u064A\u062F\u0647 \u0627\u0644\u0646\u0627\u0633.',
  'contact.sub': '\u0623\u0642\u0628\u0644 \u0645\u0634\u0627\u0631\u064A\u0639 iOS \u0627\u0644\u0645\u0633\u062A\u0642\u0644\u0629 \u2014 \u062A\u0637\u0628\u064A\u0642\u0627\u062A SwiftUI \u0645\u0646 \u0627\u0644\u0635\u0641\u0631 \u0648\u0646\u0642\u0644 UIKit \u0648\u0625\u0637\u0644\u0627\u0642 \u0639\u0644\u0649 App Store.',
  'contact.available': '\u0645\u062A\u0627\u062D \u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u062C\u062F\u064A\u062F\u0629',
  'contact.email_cta': 'hazemhabeb94@gmail.com',

  // Footer
  'footer.col1': '\u0627\u0644\u0623\u0639\u0645\u0627\u0644',
  'footer.col2': '\u0627\u0644\u0643\u062A\u0627\u0628\u0629',
  'footer.col3': '\u062A\u0648\u0627\u0635\u0644',
  'footer.projects': '\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639',
  'footer.experience': '\u0627\u0644\u062E\u0628\u0631\u0629',
  'footer.contact': '\u062A\u0648\u0627\u0635\u0644',
  'footer.articles': '\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A',
  'footer.github': 'GitHub',
  'footer.linkedin': 'LinkedIn',
  'footer.medium': 'Medium',
  'footer.email': '\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A',
  'footer.copy': '\u00A9 2026 \u062D\u0627\u0632\u0645 \u062D\u0628\u064A\u0628. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.',
  'footer.lang_en': 'EN',
  'footer.lang_ar': 'AR',
}
