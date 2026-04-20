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
  'about.p1': 'I\'m a freelance iOS engineer based in Egypt. For over five years I\'ve been shipping apps that feel like they were designed by Apple — for clients across Egypt, Australia, Saudi Arabia, and Iraq.',
  'about.p2': 'I specialize in SwiftUI and clean MVVM architecture. I care about three things: code a teammate can read at 9pm, apps that are fast on a three-year-old iPhone, and UX that feels calm and purposeful. I\'m fluent in English and Arabic, and I bring that to every product I touch.',

  // Stat
  'stat.number': '6+',
  'stat.label': 'apps shipped.',
  'stat.sub1': '4 countries',
  'stat.sub2': '5 years',
  'stat.sub3': '1 award',

  // Projects
  'projects.headline': 'Six apps. Four countries.\nOne obsession with craft.',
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
  'exp.headline': 'Five years on iOS.\nStill excited.',
  'exp.role1.title': 'Senior iOS Engineer',
  'exp.role1.company': 'Freelance',
  'exp.role1.period': '2021 \u2014 Present',
  'exp.role1.b1': 'Won Best Mobile App at the Australian Web Industry Awards 2023 with Crunchr.',
  'exp.role1.b2': 'Delivered SwiftUI apps for clients in Australia, KSA, and Iraq across wellness, fleet, and ISP domains.',
  'exp.role1.b3': 'Led full Objective-C to Swift + SwiftUI migration for Earthlink Iraq\'s official app.',
  'exp.role1.b4': 'Introduced Fastlane + Jenkins CI/CD pipelines and XCUITest coverage on multiple client projects.',

  'exp.role2.title': 'iOS Engineer',
  'exp.role2.company': 'Product Studios',
  'exp.role2.period': '2019 \u2014 2021',
  'exp.role2.b1': 'Architected PharmAcademy — one of Egypt\'s top-rated education apps on the App Store.',
  'exp.role2.b2': 'Built FleetWise with real-time MapKit tracking and offline-first Firebase data sync.',
  'exp.role2.b3': 'Shipped drugGPS with BLE device syncing, Realm persistence, and Keychain security.',
  'exp.role2.b4': 'Established MVVM conventions and code-review standards across a 4-person iOS team.',

  'exp.role3.title': 'Junior iOS Developer',
  'exp.role3.company': 'Digital Agency',
  'exp.role3.period': '2018 \u2014 2019',
  'exp.role3.b1': 'Built UIKit apps for Egyptian fintech and e-commerce clients.',
  'exp.role3.b2': 'Integrated REST APIs via URLSession + Codable; managed dependencies with CocoaPods.',
  'exp.role3.b3': 'Participated in Swift 4 to 5 migration and adopted modern Xcode workflow practices.',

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
  'h.countries.chip': '\u0623\u064F\u0637\u0644\u0642 \u0641\u064A 4 \u062F\u0648\u0644',
  'h.countries.headline': '\u0645\u0635\u0631. \u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627.\n\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629. \u0627\u0644\u0639\u0631\u0627\u0642.',
  'h.countries.sub': '\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0625\u0646\u062A\u0627\u062C\u064A\u0629 \u0641\u064A \u0623\u0631\u0628\u0639\u0629 \u0623\u0633\u0648\u0627\u0642 \u0628\u0645\u062A\u0637\u0644\u0628\u0627\u062A\u0647\u0627 \u0648\u0644\u063A\u062A\u0647\u0627 \u0648\u062A\u0648\u0642\u0639\u0627\u062A \u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0647\u0627.',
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
  'about.p1': '\u0623\u0646\u0627 \u0645\u0647\u0646\u062F\u0633 iOS \u0645\u0633\u062A\u0642\u0644 \u0645\u0642\u064A\u0645 \u0641\u064A \u0645\u0635\u0631. \u0644\u0623\u0643\u062B\u0631 \u0645\u0646 \u062E\u0645\u0633 \u0633\u0646\u0648\u0627\u062A \u0648\u0623\u0646\u0627 \u0623\u064F\u0637\u0644\u0642 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0645\u0635\u0631 \u0648\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627 \u0648\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0627\u0644\u0639\u0631\u0627\u0642.',
  'about.p2': '\u0623\u062A\u062E\u0635\u0635 \u0641\u064A SwiftUI \u0648\u0647\u0646\u062F\u0633\u0629 MVVM. \u0623\u0647\u062A\u0645 \u0628\u062B\u0644\u0627\u062B\u0629 \u0623\u0634\u064A\u0627\u0621: \u0643\u0648\u062F \u064A\u0633\u062A\u0637\u064A\u0639 \u0632\u0645\u064A\u0644\u064A \u0642\u0631\u0627\u0621\u062A\u0647 \u0641\u064A \u0627\u0644\u062A\u0627\u0633\u0639\u0629 \u0645\u0633\u0627\u0621\u064B, \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0639\u0644\u0649 iPhone \u0639\u0645\u0631\u0647 \u062B\u0644\u0627\u062B \u0633\u0646\u0648\u0627\u062A, \u0648\u062A\u062C\u0631\u0628\u0629 \u0645\u0633\u062A\u062E\u062F\u0645 \u0647\u0627\u062F\u0626\u0629.',

  // Stat
  'stat.number': '+\u0666',
  'stat.label': '\u062A\u0637\u0628\u064A\u0642 \u0623\u064F\u0637\u0644\u0642.',
  'stat.sub1': '\u0664 \u062F\u0648\u0644',
  'stat.sub2': '\u0665 \u0633\u0646\u0648\u0627\u062A',
  'stat.sub3': '\u062C\u0627\u0626\u0632\u0629',

  // Projects
  'projects.headline': '\u0633\u062A\u0629 \u062A\u0637\u0628\u064A\u0642\u0627\u062A. \u0623\u0631\u0628\u0639 \u062F\u0648\u0644.\n\u0647\u0648\u0633 \u0648\u0627\u062D\u062F \u0628\u0627\u0644\u062D\u0631\u0641\u0629.',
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
  'exp.headline': '\u062E\u0645\u0633 \u0633\u0646\u0648\u0627\u062A \u0639\u0644\u0649 iOS.\n\u0645\u0627 \u0632\u0644\u062A \u0645\u062A\u062D\u0645\u0633\u0627\u064B.',
  'exp.role1.title': '\u0645\u0647\u0646\u062F\u0633 iOS \u0623\u0648\u0644',
  'exp.role1.company': '\u0645\u0633\u062A\u0642\u0644',
  'exp.role1.period': '2021 \u2014 \u0627\u0644\u0622\u0646',
  'exp.role1.b1': '\u0641\u0632\u062A \u0628\u062C\u0627\u0626\u0632\u0629 \u0623\u0641\u0636\u0644 \u062A\u0637\u0628\u064A\u0642 \u062C\u0648\u0627\u0644 2023 \u0628\u062A\u0637\u0628\u064A\u0642 Crunchr.',
  'exp.role1.b2': '\u0623\u0637\u0644\u0642\u062A \u062A\u0637\u0628\u064A\u0642\u0627\u062A SwiftUI \u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627 \u0648\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0627\u0644\u0639\u0631\u0627\u0642.',
  'exp.role1.b3': '\u0642\u062F\u062A \u062A\u0631\u062D\u064A\u0644\u0627\u064B \u0643\u0627\u0645\u0644\u0627\u064B \u0645\u0646 Objective-C \u0625\u0644\u0649 Swift + SwiftUI.',
  'exp.role1.b4': '\u0623\u062F\u062E\u0644\u062A Fastlane + Jenkins \u0648\u063A\u0637\u0627\u0621 XCUITest \u0634\u0627\u0645\u0644\u0627\u064B.',

  'exp.role2.title': '\u0645\u0647\u0646\u062F\u0633 iOS',
  'exp.role2.company': '\u0627\u0633\u062A\u0648\u062F\u064A\u0648\u0647\u0627\u062A \u0645\u0646\u062A\u062C\u0627\u062A',
  'exp.role2.period': '2019 \u2014 2021',
  'exp.role2.b1': '\u0635\u0645\u0645\u062A \u0648\u0623\u0637\u0644\u0642\u062A PharmAcademy \u0645\u0646 \u0623\u0639\u0644\u0649 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0641\u064A \u0645\u0635\u0631.',
  'exp.role2.b2': '\u0628\u0646\u064A\u062A FleetWise \u0645\u0639 \u062A\u062A\u0628\u0639 MapKit \u0627\u0644\u0641\u0648\u0631\u064A.',
  'exp.role2.b3': '\u0623\u0637\u0644\u0642\u062A drugGPS \u0645\u0639 \u0645\u0632\u0627\u0645\u0646\u0629 BLE \u0648Realm \u0648Keychain.',
  'exp.role2.b4': '\u0631\u0633\u062E\u062A \u0645\u0639\u0627\u064A\u064A\u0631 MVVM \u0639\u0628\u0631 \u0641\u0631\u064A\u0642 iOS \u0645\u0643\u0648\u0651\u0646 \u0645\u0646 4.',

  'exp.role3.title': '\u0645\u0637\u0648\u0651\u0631 iOS \u0645\u0628\u062A\u062F\u0626',
  'exp.role3.company': '\u0648\u0643\u0627\u0644\u0629 \u0631\u0642\u0645\u064A\u0629',
  'exp.role3.period': '2018 \u2014 2019',
  'exp.role3.b1': '\u0628\u0646\u064A\u062A \u062A\u0637\u0628\u064A\u0642\u0627\u062A UIKit \u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0645\u0635\u0631.',
  'exp.role3.b2': '\u062F\u0645\u062C\u062A REST APIs \u0639\u0628\u0631 URLSession + Codable.',
  'exp.role3.b3': '\u0634\u0627\u0631\u0643\u062A \u0641\u064A \u0646\u0642\u0644 Swift 4 \u0625\u0644\u0649 5.',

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
