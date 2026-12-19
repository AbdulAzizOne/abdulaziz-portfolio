export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Arabic translation for /ar pages. */
  ar?: { name: string; quote: string; role: string };
  /** Home-page excerpt (Figma: Homepage — Final v3), when it differs from the full quote. */
  excerpt?: string;
  arExcerpt?: string;
  /** Not shown on the site yet (e.g. the full quote is still missing). */
  pending?: boolean;
  /** Lookup key for homeOrder when one person has two quotes (defaults to name). */
  key?: string;
  /** About a draft project: shown only where drafts are shown (previews), hidden in production. */
  draft?: boolean;
}

/** Home-page order (Figma v3): featured, two stacked beside it, then the rest. */
export const homeOrder = ["Mansour Marzouk", "Tareq Maayah", "Alaa Al-Najjar", "Ameed J.", "Tareq Nassif", "Ahmad Al-Nimr", "Omrie Abu Madi", "Mansour Marzouk · RADX Business"];

export const testimonials: Testimonial[] = [
  {
    quote: "Abdulaziz redesigned the RADX app end to end. He quickly understood our vision and turned it into a clear Arabic-first experience that makes users trust an assistant acting on their behalf. He met every deadline and backed each decision with a reason, which made approvals fast. I highly recommend working with him.",
    name: "Mansour Marzouk",
    excerpt: "Abdulaziz redesigned the RADX app end to end. He quickly understood our vision and turned it into a clear Arabic-first experience that makes users trust an assistant acting on their behalf. He met every deadline and backed each decision with a reason, which made approvals fast.",
    arExcerpt: "أعاد عبدالعزيز تصميم تطبيق RADX بالكامل. فهم رؤيتنا بسرعة وحوّلها إلى تجربة واضحة تبدأ بالعربية، تجعل المستخدمين يثقون بمساعد يتصرّف نيابةً عنهم. التزم بكل موعد، ودعم كل قرار بسبب واضح، ما سرّع الموافقات.",
    role: "Founder, RADX · Dubai, UAE",
    ar: {
      name: "منصور مرزوق",
      quote: "أعاد عبدالعزيز تصميم تطبيق RADX من البداية إلى النهاية. فهم رؤيتنا بسرعة، وحوّلها إلى تجربة واضحة تضع العربية أولًا، وتجعل المستخدمين يثقون بمساعد يتصرف نيابةً عنهم. التزم بكل المواعيد، ودعم كل قرار بسبب واضح، ما جعل الموافقات سريعة. أنصح بشدة بالعمل معه.",
      role: "مؤسس RADX · دبي، الإمارات",
    },
  },
  {
    quote: "Great UX/UI design and wireframing. He provided multiple prototypes in Figma and delivered high-fidelity designs for our tablet app, creating the best possible user experience. I highly recommend hiring him and would definitely work with Abdulaziz again.",
    name: "Ameed J.",
    excerpt: "Great UX/UI design and wireframing. He provided multiple prototypes in Figma and delivered high-fidelity designs for our tablet app, creating the best possible user experience.",
    arExcerpt: "تصميم UX/UI وWireframes رائعة. قدّم نماذج أولية متعددة على Figma وسلّم تصاميم عالية الدقة لتطبيق التابلت، ما أنتج أفضل تجربة مستخدم ممكنة.",
    role: "Founder, ZenRaise · USA",
    ar: {
      name: "عميد ج.",
      quote: "تصميم UX/UI وإطارات أولية رائعة. قدّم عدة نماذج أولية في Figma، وسلّم تصاميم عالية الدقة لتطبيقنا على التابلت، بأفضل تجربة مستخدم ممكنة. أنصح بشدة بالتعاقد معه، وسأعمل مع عبدالعزيز مجددًا بالتأكيد.",
      role: "مؤسس ZenRaise · الولايات المتحدة",
    },
  },
  {
    quote: "The Crpton dashboard reached a new level of quality thanks to Abdulaziz's UX/UI expertise. His thoughtful design decisions greatly enhanced the overall user experience.",
    name: "Alaa Al-Najjar",
    arExcerpt: "وصلت لوحة تحكم Crpton إلى مستوى جديد من الجودة بفضل خبرة عبدالعزيز في UX/UI. قراراته التصميمية المدروسة حسّنت تجربة المستخدم بشكل كبير.",
    role: "Founder, Crpton · Bethlehem, Palestine",
    ar: {
      name: "علاء النجار",
      quote: "وصلت لوحة تحكم Crpton إلى مستوى جديد من الجودة بفضل خبرة عبدالعزيز في UX/UI، فقد عزّزت قراراته التصميمية المدروسة تجربة المستخدم بشكل كبير.",
      role: "مؤسس Crpton · بيت لحم، فلسطين",
    },
  },
  {
    quote: "Abdulaziz is not just a UI/UX designer; he has a unique ability to turn ideas into elegant, intuitive, and meaningful digital experiences.\nHis work stands out through its attention to detail, creative thinking, and deep understanding of how users interact with products.\nSimply put, Abdulaziz designs experiences that people don’t just use — they remember.",
    name: "Tareq Nassif",
    excerpt: "Abdulaziz is not just a UI/UX designer; he has a unique ability to turn ideas into elegant, intuitive, and meaningful digital experiences. His work stands out through its attention to detail, creative thinking, and deep understanding of how users interact with products. Simply put, Abdulaziz designs experiences that people don’t just use — they remember.",
    arExcerpt: "عبدالعزيز ليس مجرد مصمم UI/UX؛ لديه قدرة فريدة على تحويل الأفكار إلى تجارب رقمية أنيقة وبديهية وذات معنى. يتميّز عمله بالاهتمام بالتفاصيل والتفكير الإبداعي والفهم العميق لطريقة تفاعل المستخدمين مع المنتجات. باختصار، يصمّم عبدالعزيز تجارب لا يستخدمها الناس فحسب، بل يتذكّرونها.",
    role: "Founder, RIS Enterprise Solutions · Germany",
    ar: {
      name: "طارق ناصيف",
      quote: "عبدالعزيز ليس مجرد مصمم UI/UX؛ فلديه قدرة فريدة على تحويل الأفكار إلى تجارب رقمية أنيقة وسهلة الاستخدام وذات معنى. يتميز عمله بالاهتمام بالتفاصيل، والتفكير الإبداعي، والفهم العميق لطريقة تفاعل المستخدمين مع المنتجات. باختصار، يصمم عبدالعزيز تجارب لا يكتفي الناس باستخدامها — بل يتذكرونها.",
      role: "مؤسس RIS Enterprise Solutions · ألمانيا",
    },
  },
  {
    quote: "Abdulaziz has been doing a great job so far on the UI/UX work for our new website. He understands the direction well, is responsive to feedback, and has been helping translate our ideas into a clearer and more user-friendly website experience. His work shows good attention to structure, visual flow, and overall usability, and we appreciate the progress made so far. Looking forward to seeing the project continue to develop.",
    name: "Ahmad Al-Nimr",
    excerpt: "… He understands the direction well, is responsive to feedback, and has been helping translate our ideas into a clearer and more user-friendly website experience.",
    arExcerpt: "… يفهم التوجّه جيداً، ويتجاوب مع الملاحظات، ويساعدنا على تحويل أفكارنا إلى تجربة موقع أوضح وأسهل للمستخدم.",
    role: "Digital Marketing Manager, AL'ARD · Nablus, Palestine",
    ar: {
      name: "أحمد النمر",
      quote: "يقوم عبدالعزيز بعمل رائع حتى الآن في تصميم UI/UX لموقعنا الجديد. فهو يفهم التوجه جيدًا، ويتجاوب مع الملاحظات، ويساعدنا على تحويل أفكارنا إلى تجربة موقع أوضح وأسهل في الاستخدام. يُظهر عمله اهتمامًا جيدًا بالبنية والتسلسل البصري وسهولة الاستخدام عمومًا، ونحن نقدّر التقدم الذي تحقق حتى الآن، ونتطلع إلى أن نرى المشروع يواصل تطوره.",
      role: "مدير التسويق الرقمي، AL'ARD · نابلس، فلسطين",
    },
  },
  {
    quote: "Based on my long-term experience working with him, I can truly say that his creative touches are always flawless and well-crafted. He is highly professional, exceptionally cooperative, and has never fallen short at any stage. He is deeply knowledgeable in his field and attuned to the latest design trends. I highly recommend working with him.",
    name: "Omrie Abu Madi",
    excerpt: "Based on my long-term experience working with him, I can truly say that his creative touches are always flawless and well-crafted. He is highly professional, exceptionally cooperative, and has never fallen short at any stage.",
    arExcerpt: "من واقع خبرتي الطويلة في العمل معه، أستطيع القول بصدق إن لمساته الإبداعية دائماً متقنة ومدروسة. محترف للغاية، ومتعاون بشكل استثنائي، ولم يقصّر في أي مرحلة.",
    role: "Founder, VBooking · Dubai, UAE",
    ar: {
      name: "عمري أبو ماضي",
      quote: "من خلال تجربتي الطويلة في العمل معه، أستطيع القول بصدق إن لمساته الإبداعية دائمًا متقنة ومدروسة بعناية. هو محترف للغاية، ومتعاون بشكل استثنائي، ولم يقصّر في أي مرحلة. يمتلك معرفة عميقة بمجاله، ويواكب أحدث اتجاهات التصميم. أنصح بشدة بالعمل معه.",
      role: "مؤسس VBooking · دبي، الإمارات",
    },
  },
  {
    quote: "Abdulaziz has shown a high level of professionalism accompanied by a deep understanding of his domain. I strongly believe he is a capable designer able to deliver high-quality products.",
    name: "Tareq Maayah",
    arExcerpt: "أظهر عبدالعزيز مستوى عالياً من الاحترافية مع فهم عميق لمجاله. أؤمن بشدة بأنه مصمم قادر على تقديم منتجات عالية الجودة.",
    role: "CEO, EXALT Technologies · Ramallah, Palestine",
    ar: {
      name: "طارق معايعة",
      quote: "أظهر عبدالعزيز مستوى عاليًا من الاحترافية، مصحوبًا بفهم عميق لمجاله. وأؤمن تمامًا بأنه مصمم كفء قادر على تقديم منتجات عالية الجودة.",
      role: "الرئيس التنفيذي، EXALT Technologies · رام الله، فلسطين",
    },
  },
  {
    // RADX Business (Figma Homepage v7, 19 Dec): fifth card when expanded.
    quote: "Abdulaziz designed the RADX Business platform end to end and made a complex B2B system feel simple for small business owners. He met every deadline and kept every screen organized and ready for our developers.",
    name: "Mansour Marzouk",
    key: "Mansour Marzouk · RADX Business",
    role: "Founder, RADX · Dubai, UAE",
    ar: {
      name: "منصور مرزوق",
      quote: "صمّم عبدالعزيز منصة RADX Business بالكامل، وجعل نظامًا معقّدًا بين الشركات يبدو بسيطًا لأصحاب الأعمال الصغيرة. التزم بكل المواعيد، وأبقى كل شاشة منظّمة وجاهزة لمطوّرينا.",
      role: "مؤسس RADX · دبي، الإمارات",
    },
  },
  {
    // Figma's "Modal / All testimonials" frame (node 300:1161) truncates this
    // quote with an ellipsis ("…he has a great eye for design…"). That's the
    // only wording available from the design — the full approved quote from
    // this Upwork client isn't in the file, so this needs the real text
    // before it ships.
    quote: "It has been a great pleasure to work with Abdulaziz, he has a great eye for design…",
    name: "Mohammad A.",
    role: "Client via Upwork · Clifton, USA",
    // Removed from the homepage display; stays here until the full quote exists.
    pending: true,
  },
];
