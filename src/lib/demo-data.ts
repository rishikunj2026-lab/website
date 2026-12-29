import type { ActivityItem, GalleryItem } from "@/types";

/**
 * Clearly marked demonstration content used only when the database
 * does not yet have admin-published records. Never presented as
 * verified organizational achievements.
 */
export const DEMO_ACTIVITIES: ActivityItem[] = [
  {
    _id: "demo-blood-donation",
    titleEn: "Voluntary Blood Donation Awareness Camp (Demonstration)",
    titleHi: "स्वैच्छिक रक्तदान जागरूकता शिविर (उदाहरण सामग्री)",
    category: "blood-donation",
    date: "2026-10-15",
    locationEn: "Sandla, Tehsil Badnawar, Dist. Dhar",
    locationHi: "संदला, तहसील बदनावर, जिला धार",
    summaryEn:
      "Demonstration entry illustrating how Rishikunj documents voluntary blood donation awareness and community donor outreach.",
    summaryHi:
      "यह उदाहरण प्रविष्टि दर्शाती है कि ऋषिकुञ्ज स्वैच्छिक रक्तदान जागरूकता और सामुदायिक संवाद को किस प्रकार संकलित करता है।",
    descriptionEn:
      "Demonstration Content: This sample activity shows the structure for recording voluntary blood donation awareness sessions, donor counseling, and community participation in Sandla and nearby villages. Actual verified event reports can be published from the Admin Panel.",
    descriptionHi:
      "उदाहरण सामग्री: यह नमूना गतिविधि संदला और आसपास के ग्रामों में स्वैच्छिक रक्तदान जागरूकता सत्र, रक्तदाता परामर्श और सामुदायिक सहभागिता के दस्तावेज़ीकरण का प्रारूप दर्शाती है। वास्तविक सत्यापित विवरण एडमिन पैनल से प्रकाशित किए जा सकते हैं।",
    imageUrl: "/images/blood-donation.svg",
    isDemo: true,
  },
  {
    _id: "demo-environmental",
    titleEn: "Village Plantation & Sapling Care Drive (Demonstration)",
    titleHi: "ग्राम वृक्षारोपण एवं पौध संरक्षण अभियान (उदाहरण सामग्री)",
    category: "environmental-activities",
    date: "2026-08-15",
    locationEn: "Sandla & Nearby Gram Areas, Dhar",
    locationHi: "संदला एवं समीपस्थ ग्राम क्षेत्र, धार",
    summaryEn:
      "Demonstration entry showing community-led tree plantation and local stewardship for environmental protection.",
    summaryHi:
      "पर्यावरण संरक्षण हेतु सामुदायिक वृक्षारोपण और स्थानीय देखभाल के प्रारूप को दर्शाती उदाहरण प्रविष्टि।",
    descriptionEn:
      "Demonstration Content: Illustrates how environmental protection activities—such as native sapling plantation, water conservation awareness, and plastic-free village drives—are listed with full bilingual details.",
    descriptionHi:
      "उदाहरण सामग्री: यह दर्शाती है कि देशी पौधों के रोपण, जल संरक्षण जागरूकता और स्वच्छ पर्यावरण अभियानों का द्विभाषी विवरण वेबसाइट पर कैसे प्रदर्शित होता है।",
    imageUrl: "/images/environment.svg",
    isDemo: true,
  },
  {
    _id: "demo-rural-development",
    titleEn: "Community Dialogue & Rural Welfare Workshop (Demonstration)",
    titleHi: "सामुदायिक संवाद एवं ग्राम विकास कार्यशाला (उदाहरण सामग्री)",
    category: "rural-development",
    date: "2026-09-20",
    locationEn: "Sandla, Tehsil Badnawar",
    locationHi: "संदला, तहसील बदनावर",
    summaryEn:
      "Demonstration entry highlighting participatory community meetings on education, hygiene, and rural welfare.",
    summaryHi:
      "शिक्षा, स्वच्छता और ग्रामीण कल्याण पर सामुदायिक बैठकों के प्रारूप को दर्शाती उदाहरण प्रविष्टि।",
    descriptionEn:
      "Demonstration Content: Represents community development and social awareness gatherings where local residents, youth volunteers, and elders collaborate on shared civic priorities.",
    descriptionHi:
      "उदाहरण सामग्री: यह सामुदायिक विकास और सामाजिक जागरूकता बैठकों का नमूना प्रारूप है, जहाँ स्थानीय नागरिक और युवा स्वयंसेवक साझा प्राथमिकताओं पर संवाद करते हैं।",
    imageUrl: "/images/community.svg",
    isDemo: true,
  },
  {
    _id: "demo-animal-welfare",
    titleEn: "Animal Welfare & Water Bowl Initiative (Demonstration)",
    titleHi: "जीव दया एवं पेयजल पात्र अभियान (उदाहरण सामग्री)",
    category: "animal-welfare",
    date: "2026-05-10",
    locationEn: "Sandla Village, District Dhar",
    locationHi: "ग्राम संदला, जिला धार",
    summaryEn:
      "Demonstration entry illustrating compassionate care, drinking water arrangements, and awareness for stray animals and birds.",
    summaryHi:
      "पशु-पक्षियों के प्रति करुणा, पेयजल व्यवस्था और देखभाल जागरूकता को दर्शाती उदाहरण प्रविष्टि।",
    descriptionEn:
      "Demonstration Content: Shows how animal welfare activities—including seasonal water bowls, basic care support, and community sensitization—are documented once verified.",
    descriptionHi:
      "उदाहरण सामग्री: यह दर्शाती है कि पशु-पक्षियों के लिए पेयजल पात्र, देखभाल सहयोग और संवेदनशीलता अभियानों का विवरण कैसे साझा किया जाता है।",
    imageUrl: "/images/animal-welfare.svg",
    isDemo: true,
  },
];

export const DEMO_GALLERY: GalleryItem[] = [
  {
    _id: "demo-gal-1",
    titleEn: "Community Welfare Gathering (Demo)",
    titleHi: "सामुदायिक सेवा संवाद (उदाहरण)",
    captionEn: "Demonstration placeholder image — upload actual event photos via Admin Panel.",
    captionHi: "उदाहरण चित्र — एडमिन पैनल से वास्तविक कार्यक्रम फ़ोटो अपलोड करें।",
    category: "community-development",
    date: "2026-09-20",
    imageUrl: "/images/community.svg",
    isDemo: true,
  },
  {
    _id: "demo-gal-2",
    titleEn: "Voluntary Blood Donation Drive (Demo)",
    titleHi: "स्वैच्छिक रक्तदान जागरूकता (उदाहरण)",
    captionEn: "Demonstration placeholder image for blood donation awareness.",
    captionHi: "रक्तदान जागरूकता हेतु उदाहरण चित्र।",
    category: "blood-donation",
    date: "2026-10-15",
    imageUrl: "/images/blood-donation.svg",
    isDemo: true,
  },
  {
    _id: "demo-gal-3",
    titleEn: "Tree Plantation & Environment (Demo)",
    titleHi: "वृक्षारोपण एवं पर्यावरण (उदाहरण)",
    captionEn: "Demonstration placeholder image for environmental activities.",
    captionHi: "पर्यावरण संरक्षण गतिविधि हेतु उदाहरण चित्र।",
    category: "environmental-activities",
    date: "2026-08-15",
    imageUrl: "/images/environment.svg",
    isDemo: true,
  },
  {
    _id: "demo-gal-4",
    titleEn: "Animal Welfare Care (Demo)",
    titleHi: "जीव दया एवं पशु कल्याण (उदाहरण)",
    captionEn: "Demonstration placeholder image for animal welfare.",
    captionHi: "पशु कल्याण गतिविधि हेतु उदाहरण चित्र।",
    category: "animal-welfare",
    date: "2026-05-10",
    imageUrl: "/images/animal-welfare.svg",
    isDemo: true,
  },
];
