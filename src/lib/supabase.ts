export type Exam = {
  id: string;
  name_ar: string;
  name_en: string;
  description: string;
  icon_key: string;
  duration_minutes: number;
  display_order: number;
  is_published: boolean;
};

export type Question = {
  id: string;
  exam_id: string;
  question_text_ar: string;
  question_text_en: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: number;
  is_english: boolean;
  display_order: number;
  explanation: string;
};

export type QuestionDraft = Omit<Question, 'id' | 'exam_id'>;

const EXAM_AR_ID = '11111111-1111-1111-1111-111111111111';
const EXAM_EN_ID = '22222222-2222-2222-2222-222222222222';
const EXAM_COMP_ID = '44444444-4444-4444-4444-444444444444';

const INITIAL_EXAMS: Exam[] = [
  {
    id: EXAM_AR_ID,
    name_ar: 'اللغة العربية',
    name_en: 'Arabic Language',
    description: 'يقيس مهارات النحو والصرف والبلاغة والإملاء والفهم القرائي في اللغة العربية.',
    icon_key: 'arabic',
    duration_minutes: 45,
    display_order: 1,
    is_published: true,
  },
  {
    id: EXAM_EN_ID,
    name_ar: 'اللغة الإنجليزية',
    name_en: 'English Language',
    description: 'يقيس قواعد اللغة الإنجليزية والمفردات والتراكيب اللغوية الأساسية.',
    icon_key: 'english',
    duration_minutes: 30,
    display_order: 2,
    is_published: true,
  },
  {
    id: EXAM_COMP_ID,
    name_ar: 'مهارات الحاسوب',
    name_en: 'Computer Skills',
    description: 'يقيس أساسيات الحاسوب ونظم التشغيل وبرمجيات المكتب والإنترنت.',
    icon_key: 'computer',
    duration_minutes: 30,
    display_order: 3,
    is_published: true,
  },
];

type RawQuestion = [
  exam_id: string,
  question_text_ar: string,
  question_text_en: string,
  option_a: string,
  option_b: string,
  option_c: string,
  option_d: string,
  correct_option: number,
  is_english: boolean,
  display_order: number,
  explanation: string,
];

const RAW_QUESTIONS: RawQuestion[] = [
  // ================= مهارات الحاسوب =================
  [EXAM_COMP_ID, '', 'To move data from one part of the document to another, the following is used:', 'copy and undo', 'cut and paste', 'cut and delete', 'copy and paste', 2, true, 1, 'تُستخدم عملية القص واللصق (Cut and Paste) لنقل البيانات من مكان إلى آخر، بينما تُستخدم النسخ واللصق (Copy and Paste) لتكرارها.'],
  [EXAM_COMP_ID, '', 'What is the blank space outside the printing area on a page?', 'clipart', 'Footer', 'Header', 'Margins', 4, true, 2, 'الهوامش (Margins) هي المساحات الفارغة المحيطة بمنطقة الطباعة من الجهات الأربع للصفحة.'],
  [EXAM_COMP_ID, '', 'Which is not in MS Word?', 'Bold', 'Magic tool', 'font', 'Italic', 2, true, 3, 'أداة (Magic tool) غير موجودة في برنامج معالج النصوص MS Word (تُستخدم عادةً في برامج تحرير الصور)، بينما Bold و Font و Italic من أدوات تنسيق النصوص الأساسية.'],
  [EXAM_COMP_ID, '', 'Which menu in MS Word can be used to change character size and typeface?', 'format', 'tools', 'view', 'data', 1, true, 4, 'تُستخدم قائمة التنسيق (Format) لتغيير حجم الخط ونوعه (Typeface) وخصائصه.'],
  [EXAM_COMP_ID, '', 'Go to end of a line, press:', 'end', 'home', 'tab', 'num lock', 1, true, 5, 'مفتاح End ينقل المؤشر إلى نهاية السطر الحالي، بينما مفتاح Home ينقله إلى بدايته.'],
  [EXAM_COMP_ID, '', 'Which bar shows the current position as far as the text goes?', 'title bar', 'Menu bar', 'Status bar', 'scroll bar', 3, true, 6, 'شريط الحالة (Status bar) في أسفل النافذة يعرض رقم الصفحة والسطر والموضع الحالي للنص وعدد الكلمات.'],
  [EXAM_COMP_ID, '', 'Which of these file names refers to a word processor?', 'Document 1', 'Book 1', 'Presentation 1', 'Data 1', 1, true, 7, 'الاسم الافتراضي للمستند الجديد في معالج النصوص Word هو Document 1 (بينما Book1 للإكسل و Presentation1 للباوربوينت).'],
  [EXAM_COMP_ID, '', 'A word processor would be used best to:', 'type a story', 'paint a picture', 'draw a diagram', 'work out income and expenses', 1, true, 8, 'الوظيفة الأساسية لبرامج معالجة النصوص هي كتابة المستندات والقصص والتقارير وتحريرها وتنسيقها.'],
  [EXAM_COMP_ID, '', 'There are many Slide transitions to choose from, each one of which allows you to control the speed and even add:', 'slide', 'error', 'file', 'sound', 4, true, 9, 'تتيح خيارات الانتقال بين الشرائح (Slide Transitions) في PowerPoint التحكم في سرعة الحركة وإضافة مؤثر صوتي (Sound).'],
  [EXAM_COMP_ID, '', '............... are motion effects that when in Slide Show view add movement to your slides as you advance from one slide to another:', 'video', 'Error', 'Transitions', 'Sound file', 3, true, 10, 'المراحل الانتقالية (Transitions) هي التأثيرات الحركية التي تظهر عند الانتقال من شريحة إلى أخرى أثناء العرض.'],
  [EXAM_COMP_ID, 'المفتاح الذي يجب الضغط عليه لبدء فقرة جديدة في MS Word هو:', '', 'مفتاح المؤشر لأسفل', 'Ctrl + Enter', 'مفتاح الإدخال', 'Shift + Enter', 3, false, 11, 'الضغط على مفتاح الإدخال (Enter) يُنهي الفقرة الحالية ويبدأ فقرة جديدة.'],
  [EXAM_COMP_ID, '', 'The name of a Word document displays in:', 'title bar', 'home tab', 'ribbon', 'status bar', 1, true, 12, 'يظهر اسم المستند المفتوح واسم البرنامج في شريط العنوان (Title bar) أعلى النافذة.'],
  [EXAM_COMP_ID, '', '...... is one of the most popular cloud-based storage services:', 'Mozy', 'Google drive', 'google', 'google chrome', 2, true, 13, 'يُعد Google Drive من أشهر خدمات التخزين السحابي (Cloud-based storage).'],
  [EXAM_COMP_ID, '', 'Which of the following is an example of page orientation?', 'Superscript', 'Landscape', 'Subscript', 'A4', 2, true, 14, 'اتجاه الصفحة (Page orientation) إما أن يكون عمودياً (Portrait) أو أفقياً (Landscape).'],
  [EXAM_COMP_ID, 'في Microsoft Word يمكنك تحديد تكرار من قائمة "تحرير" لإعادة أمر أو إجراء أو كتابة أو اضغط على:', '', 'F4', 'F1', 'F5', 'F2', 1, false, 15, 'يُستخدم المفتاح F4 في برامج أوفيس لتكرار آخر أمر أو إجراء تم تنفيذه.'],
  [EXAM_COMP_ID, 'الذاكرة التي يتم فيها تخزين المدخلات، تعليمات البرنامج، ونتائج الحسابات والمخرجات قبل أو بعد معالجتها هي:', '', 'الذاكرة المساعدة', 'الذاكرة الرئيسية', 'ذاكرة القراءة فقط', 'الذاكرة العشوائية', 2, false, 16, 'تتولى الذاكرة الرئيسية (Main Memory) الاحتفاظ بالبيانات والتعليمات والنتائج قبل المعالجة وأثناءها وبعدها.'],
  [EXAM_COMP_ID, 'يطلق على لغة قواعد البيانات التي تستخدم في صناعة الملفات والشاشات والتقارير:', '', 'لغة الاستعلام', 'لغة الآلة', 'لغة التجميع', 'لغة البيسك', 1, false, 17, 'لغة الاستعلام (Query Language مثل SQL) هي اللغة المتخصصة في التعامل مع قواعد البيانات واسترجاع المعلومات وبناء التقارير.'],
  [EXAM_COMP_ID, 'الوحدة التي تستخدم في إرسال واستقبال البيانات عبر خطوط الهاتف وتوفر الاتصال بالإنترنت:', '', 'كرت الشاشة', 'كرت الشبكة card network', 'المودم modem', 'كرت التجميع', 3, false, 18, 'المودم (Modem) يقوم بتحويل الإشارات الرقمية إلى تماثلية وبالعكس لنقل البيانات عبر خطوط الهاتف.'],
  [EXAM_COMP_ID, 'المنفذ المتوازي في جهاز الحاسوب يستخدم عادة لتوصيل الطابعة يسمى:', '', 'COM', 'MODEM', 'LP', 'لا شيء مما ذكر', 3, false, 19, 'المنفذ المتوازي (Parallel Port / LPT أو LP) كان يُستخدم تقليدياً لتوصيل الطابعات، بينما COM للمنافذ التسلسلية.'],
  [EXAM_COMP_ID, 'توصيل أجهزة الحواسيب معاً في الشبكة يعني:', '', 'عدم الحاجة لاستخدام الطابعات', 'عدم الحاجة للرسائل الإلكترونية', 'أن تصبح أجهزة الحواسيب أكثر أمناً واستقراراً وأسهل في الاستخدام', 'استطاعة المستخدم المشاركة في الملفات والموارد والطابعات', 4, false, 20, 'الهدف الأساسي من شبكات الحاسوب هو مشاركة البيانات والملفات والموارد والأجهزة الطرفية كالطابعات بين المستخدمين.'],
  [EXAM_COMP_ID, 'مرجع الخلية لنطاق من الخلايا يبدأ في الخلية B1 وينتقل إلى العمود G وينزل إلى الصف 10 هو:', '', 'B1:G10', 'B1.G10', 'G10;B1', 'B1-G10', 1, false, 21, 'في برنامج Excel يُفصل بين بداية النطاق ونهايته بنقطتين رأسيتين (:)، فيُكتب B1:G10.'],
  [EXAM_COMP_ID, 'استخدم "حفظ باسم" عندما تحتاج إلى القيام بما يلي:', '', 'احفظ نسخة قابلة للتحرير من المستند الأصلي', 'أعد تسمية المستند الخاص بك', 'قم بإنشاء نسخة مكررة من المستند الخاص بك', 'جميع ما ذكر', 4, false, 22, 'أمر (حفظ باسم / Save As) يُستخدم لحفظ نسخة جديدة باسم مختلف أو بصيغة أخرى أو في موقع آخر مع الإبقاء على الملف الأصلي.'],

  // ================= اللغة الإنجليزية =================
  [EXAM_EN_ID, '', 'Ali is _________ than his brother.', 'most cleverer', 'is not cleverer', 'clever', 'cleverer', 4, true, 1, "Comparative form of 'clever' with 'than' is 'cleverer' (or 'more clever'); 'is' is already present in the sentence."],
  [EXAM_EN_ID, '', 'How long does it _____________ you to go back home?', 'takes', 'taking', 'take', 'took', 3, true, 2, "After the auxiliary verb 'does' in questions, the base form of the verb ('take') must be used."],
  [EXAM_EN_ID, '', 'Going online means:', 'using the internet', 'competing with', 'agreeing with', 'calling somebody', 1, true, 3, "'Going online' is an idiom meaning connecting to and using the internet."],
  [EXAM_EN_ID, '', 'Give this paper to ______.', 'they', 'him', 'she', 'he', 2, true, 4, "After a preposition ('to'), an object pronoun ('him') is required."],
  [EXAM_EN_ID, '', 'Here is your car key. I found ________ in the drawer.', 'he', 'them', 'it', 'you', 3, true, 5, "'Your car key' is singular and inanimate, so the singular object pronoun 'it' refers back to it."],
  [EXAM_EN_ID, '', 'He used to ____ up early.', 'wake', 'waking', 'woke', 'wakes', 1, true, 6, "The structure 'used to + base verb' expresses a past habit ('used to wake')."],
  [EXAM_EN_ID, '', 'It is _________ for people to drink lots of soda.', 'unhealthy', 'health', 'healthwise', 'healthier', 1, true, 7, "After 'It is', an adjective describing the action is needed, and drinking lots of soda is 'unhealthy'."],
  [EXAM_EN_ID, '', 'The plural form of "mouse" is:', 'mice', 'mouses', 'mousis', 'mices', 1, true, 8, "'Mouse' has an irregular plural form: 'mice'."],
  [EXAM_EN_ID, '', 'The children have ____ for their good work at school.', 'reward', 'rewarded', 'been rewarded', 'being rewarded', 3, true, 9, "Present Perfect Passive ('have been rewarded') is required because the children received the reward."],
  [EXAM_EN_ID, '', "The laptop isn't in the office. _____?", 'is it', "isn't it", 'does it', "doesn't it", 1, true, 10, "A negative statement with 'isn't' takes a positive question tag ('is it?')."],
  [EXAM_EN_ID, '', '"Why" is used to ask about:', 'result', 'manner', 'reason', 'quantity', 3, true, 11, "The question word 'why' is used to inquire about a cause or reason."],
  [EXAM_EN_ID, '', 'The silent letter in the word (honest) is:', '/h/', '/n/', '/s/', '/t/', 1, true, 12, "In 'honest', the initial 'h' is silent and the word starts with a vowel sound."],
  [EXAM_EN_ID, '', 'If I _____ a car, I would arrive on time.', 'have', 'had', 'would have', 'am', 2, true, 13, "Second Conditional structure: 'If + Past Simple (had), would + base verb'."],
  [EXAM_EN_ID, '', "Mohammad has recently got a job as a ________. He oversees people's activities on Facebook and Twitter.", 'web designer', 'chemist', 'social media assistant', 'architecture', 3, true, 14, 'Managing and monitoring activity on Facebook and Twitter is the role of a social media assistant.'],
  [EXAM_EN_ID, '', 'Can you give me that handbag? Which _____ do you mean?', 'those', 'these', 'ones', 'one', 4, true, 15, "'That handbag' is singular, so the singular pronoun 'one' is used after 'which'."],
  [EXAM_EN_ID, '', "I'm really _____________ to the party. All my old friends will be there.", 'appreciating', 'looking forward', 'thinking about', 'enjoying', 2, true, 16, "The phrasal verb 'look forward to' means to feel excited about a future event."],
  [EXAM_EN_ID, '', "I'd like a _________ of coffee, please.", 'plate', 'bottle', 'glass', 'cup', 4, true, 17, "The standard container collocation for hot coffee is 'a cup of coffee'."],
  [EXAM_EN_ID, '', "He's _____________ the newspaper.", 'listening', 'seeing', 'reading', 'watching', 3, true, 18, "The verb 'read' collocates with books, magazines, and newspapers."],
  [EXAM_EN_ID, '', "Can I _________ your dictionary, please? Yes of course. But I'd like it back for the weekend.", 'borrow', 'lend', 'keep', 'give', 1, true, 19, "'Borrow' means to take and use something belonging to someone else temporarily."],
  [EXAM_EN_ID, '', 'six, seven, ________, nine, ten', 'three', 'eight', 'five', 'one', 2, true, 20, 'The sequential number between seven (7) and nine (9) is eight (8).'],
  [EXAM_EN_ID, '', 'The hotel was so awful that we wrote a letter of ____________ to the agency when we got back home.', 'relief', 'complaint', 'thanks', 'warning', 2, true, 21, "A 'letter of complaint' is written to express dissatisfaction with poor service."],
  [EXAM_EN_ID, '', '____________ a flight attendant.', 'Is he', 'Is she', 'They are', 'He is', 4, true, 22, "The sentence ends with a period (declarative statement) and uses singular 'a', making 'He is' the only grammatically valid choice."],
  [EXAM_EN_ID, '', 'One of these is not used in the classroom:', 'energy bar', 'board', 'eraser', 'pen', 1, true, 23, "An 'energy bar' is a snack food, whereas board, eraser, and pen are classroom tools."],
  [EXAM_EN_ID, '', 'Mrs. Morrison, the math teacher, asked Sami to use a/an ____________ to clean the board.', 'flashdrive', 'eraser', 'pen', 'energybar', 2, true, 24, "An 'eraser' (board eraser) is used to wipe writing off a classroom board."],

  // ================= اللغة العربية =================
  [EXAM_AR_ID, 'هذه سيارتي المفضلة. (سيارتي) خبر:', '', 'مرفوع بالضمة الظاهرة', 'منصوب بالياء', 'مرفوع بضمة مقدرة على الياء', 'مرفوع بضمة مقدرة على التاء', 4, false, 1, 'سيارتي خبر مرفوع وعلامة رفعه الضمة المقدرة على التاء، منع من ظهورها اشتغال المحل بحركة المناسبة لياء المتكلم.'],
  [EXAM_AR_ID, 'متى السفر؟ .. حركة آخر كلمة (السفر):', '', 'ضمة', 'فتحة', 'كسرة', 'سكون', 1, false, 2, '(متى) اسم استفهام مبني في محل رفع خبر مقدم، و(السفرُ) مبتدأ مؤخر مرفوع وعلامة رفعه الضمة.'],
  [EXAM_AR_ID, 'رفع الله درجات أولي العلم .... المفعول به (درجات) منصوب بـ:', '', 'فتحة مقدرة', 'فتحة', 'كسرة', 'الألف', 3, false, 3, 'كلمة (درجات) جمع مؤنث سالم، وجمع المؤنث السالم يُنصب وعلامة نصبه الكسرة نيابة عن الفتحة.'],
  [EXAM_AR_ID, 'واحد من الأفعال الآتية جاء لازماً:', '', 'وقف', 'رأى', 'شرب', 'وجد', 1, false, 4, 'الفعل (وقف) فعل لازم يكتفي بفاعله ولا يحتاج إلى مفعول به، بينما (رأى، شرب، وجد) أفعال متعدية.'],
  [EXAM_AR_ID, '(أسعدني أنك ناجح) إعراب كلمة (ناجح) هو:', '', 'خبر أن مرفوع', 'مبتدأ مؤخر مرفوع', 'فاعل أسعد مرفوع', 'نائب فاعل مرفوع', 1, false, 5, 'الكاف ضمير متصل في محل نصب اسم (أنّ)، و(ناجح) خبر (أنّ) مرفوع وعلامة رفعه الضمة.'],
  [EXAM_AR_ID, '(أإله مع الله) المبتدأ في الجملة هو:', '', 'لفظ الجلالة', 'إله', 'مع الله', 'الهمزة', 2, false, 6, 'الهمزة للاستفهام، و(إلهٌ) مبتدأ مرفوع وعلامة رفعه الضمة، وشبه الجملة (مع الله) في محل رفع خبر.'],
  [EXAM_AR_ID, 'الفعل (نأى) فعل:', '', 'صحيح', 'معتل ناقص', 'مهموز', 'لفيف مقرون', 2, false, 7, 'الفعل (نأى) ينتهي بحرف علة (الألف)، فيُصنّف في الصرف فعلاً معتلاً ناقصاً.'],
  [EXAM_AR_ID, 'جملة واحدة صحيحة من الجمل الآتية:', '', 'أُكِل أكلٌ لذيذ', 'فُهِم فَهمُ الدرسَ', 'أُكِلَ أكلٌ', 'يُسبّح سبحانُ الله', 1, false, 8, 'ينوب المفعول المطلق المتصرف الموصوف (أكلٌ لذيذ) عن الفاعل عند بناء الفعل للمجهول.'],
  [EXAM_AR_ID, 'أي العبارات الآتية صحيحة نحوياً:', '', 'فيك مروءة', 'طالب حاضر', 'كتاب مفيد', 'وردة بيدي', 1, false, 9, 'يجوز الابتداء بالنكرة (مروءة) إذا تقدّم عليها الخبر وكان شبه جملة (فيك).'],
  [EXAM_AR_ID, 'اسماً مما يلي ممنوع من الصرف:', '', 'بشرى', 'لوط', 'العلماء', 'هدى', 1, false, 10, '(بشرى) ممنوع من الصرف لأنه اسم مختوم بألف التأنيث المقصورة الزائدة.'],
  [EXAM_AR_ID, 'غيرُ مجدٍ في ملتي واعتقادي نوح باكٍ ولا ترنم شادٍ. الكلمة (شادٍ) هي:', '', 'فعل', 'مجرور بالكسرة الظاهرة', 'اسم منقوص', 'اسم مفعول', 3, false, 11, '(شادٍ) اسم منقوص أصلها (شادي)، حُذفت ياؤها وعُوّض عنها بتنوين العوض لأنها نكرة مجرورة.'],
  [EXAM_AR_ID, 'اشتريت كتاباً قديماً بدينار. إعراب (قديماً) هو:', '', 'حال منصوب', 'مفعول به منصوب', 'مفعول ثاني', 'نعت', 4, false, 12, '(قديماً) نعت منصوب وعلامة نصبه الفتحة، يطابق المنعوت (كتاباً) في التنكير والنصب والإفراد والتذكير.'],
  [EXAM_AR_ID, 'تقدّم المحاسب لشغل هذه الوظيفة، المبنيات في الجملة السابقة هي:', '', 'هذه', 'ل / هذه', 'تقدّم / ل / هذه', 'تقدّم', 3, false, 13, 'الفعل الماضي (تقدّم) مبني على الفتح، وحرف الجر (لـ) مبني، واسم الإشارة (هذه) مبني.'],
  [EXAM_AR_ID, 'استراح من لا عقل له. معنى الجملة السابقة:', '', 'العاقل كثير الهموم والتفكر في الأمور', 'الغبي كثير الهموم والتفكر في الأمور', 'صاحب العقل دائم الراحة', 'لا شيء مما ذكر', 1, false, 14, 'تدل العبارة بالمفهوم المقابل على أن صاحب العقل كثير الهموم والتفكير في شؤون الحياة.'],
  [EXAM_AR_ID, 'اختلط الحابل بالنابل، مثل يقال في:', '', 'الحرب', 'وصف رجل تائه', 'اختلاط الأمور', 'الذي لا يميز بين حابله ونابله', 3, false, 15, 'يُضرب هذا المثل عند اضطراب الأمور واختلاطها وتشابكها.'],
  [EXAM_AR_ID, 'كالعير في البيداء يقتلها الظمأ والماء فوق ظهورها محمول، يقال المثل في:', '', 'الذي لا يعرف كيف يتصرف', 'صاحب المهنة القدير بها والعاجز عن إنجازها بنفسه', 'العير الغبي', 'لا شيء مما ذكر', 2, false, 16, 'يُضرب المثل لمن يملك الشيء أو القدرة ولا يستطيع الانتفاع به لنفسه.'],
  [EXAM_AR_ID, 'وافق شنٌّ طبقة، يقال في:', '', 'التضاد', 'الاجتماع في خلق أو صفة واحدة', 'الحب', 'الكره', 2, false, 17, 'مثل عربي قديم يُضرب للمتوافقين في الطبع والصفات والفهم.'],
  [EXAM_AR_ID, 'الصارم من أسماء:', '', 'الأسد', 'السيف', 'الثعلب', 'اللسان', 2, false, 18, 'الصارم في اللغة العربية هو اسم من أسماء السيف القاطع.'],
  [EXAM_AR_ID, 'العُصبة، لفظ يطلق على:', '', 'الجماعة من 10 إلى 40', 'الجماعة الذين عددهم 20', 'الجماعة من 3 إلى 9', 'الجماعة من 100 وأكثر', 1, false, 19, 'العُصبة في اللغة تطلق على الجماعة من الناس ما بين العشرة إلى الأربعين.'],
  [EXAM_AR_ID, 'جاء قاضٍ عادل، (قاضٍ) اسم:', '', 'مقصور', 'ممدود', 'منقوص', 'أ + ب', 3, false, 20, '(قاضٍ) اسم منقوص أصله (القاضي)، حُذفت ياؤه لأنه نكرة مرفوعة.'],
  [EXAM_AR_ID, 'ابن العربي من أشهر شعراء:', '', 'الصعاليك', 'المتصوفة', 'المديح', 'الموشحات', 2, false, 21, 'محيي الدين بن عربي من أشهر أعلام وشعراء التصوف في الأدب العربي.'],
  [EXAM_AR_ID, 'إذا اتصل الضمير بالاسم فالضمير في محل:', '', 'نصب', 'جر', 'جزم', 'رفع', 2, false, 22, 'أي ضمير يتصل بالاسم يُعرب ضميراً متصلاً مبنياً في محل جر مضاف إليه.'],
  [EXAM_AR_ID, 'الصحيح أن نقول:', '', 'هؤلاء المجتهدون', 'هؤلاء أبوانك', 'هؤلاء مجتهدين', 'هؤلاء مجتهدون', 4, false, 23, '(هؤلاء مجتهدون) جملة اسمية تامة المعنى تتكون من مبتدأ (هؤلاء) وخبر مرفوع بالواو (مجتهدون).'],
  [EXAM_AR_ID, 'المضاف إليه في (كلامك) في الجملة التالية: كلامك عنوان شخصيتك:', '', 'ضمير متصل', 'اسم ظاهر', 'اسم إشارة', 'جملة', 1, false, 24, 'كاف المخاطب المتصلة بالاسم (كلام) ضمير متصل مبني في محل جر مضاف إليه.'],
  [EXAM_AR_ID, 'الفن البديعي في قوله تعالى: "الذي خلق فسوى والذي قدّر فهدى" هو:', '', 'الجناس', 'السجع', 'المقابلة', 'الطباق', 2, false, 25, 'توافق الفواصل في الحرف الأخير (فسوى / فهدى) يُسمى في البلاغة سجعاً.'],
  [EXAM_AR_ID, 'العدد المبني فيما يأتي هو:', '', 'عشرون', 'عشر', 'ثلاث', 'أحد عشر', 4, false, 26, 'الأعداد المركبة من (11 إلى 19) ما عدا (12) تُبنى على فتح الجزأين.'],
  [EXAM_AR_ID, 'في قولنا: المعلمات يجتهدن في عملهن فإن الفعل (يجتهدن) مبني على:', '', 'الضم', 'الكسر', 'السكون', 'الفتح', 3, false, 27, 'يُبنى الفعل المضارع على السكون إذا اتصلت به نون النسوة اتصالاً مباشراً.'],
  [EXAM_AR_ID, 'كُتبت الهمزة في وسط الكلمة (رئة) على ياء:', '', 'لأنها مفتوحة بعد كسر', 'لأنها متوسطة في اسم مفرد', 'لأنها متوسطة في اسم مؤنث', 'لأنها مضمومة', 1, false, 28, 'حركة الهمزة الفتحة وحركة ما قبلها (الراء) الكسرة، والكسرة أقوى من الفتحة فتُكتب على نبرة (ياء).'],
  [EXAM_AR_ID, 'الفعل (ظنّ) يحتاج إلى:', '', 'مفعولين', 'مفعول واحد', 'لا يحتاج إلى مفعول به', 'ثلاثة مفاعيل', 1, false, 29, 'الفعل (ظنّ) من أفعال الرجحان التي تنصب مفعولين أصلهما مبتدأ وخبر.'],
  [EXAM_AR_ID, '(قلّما ينجح الكسول)، قلّ: فعل ماضٍ فاعله:', '', 'ما الكسول', 'الجملة الفعلية ينجح', 'لا يأخذ فاعلاً', 'الكسول', 3, false, 30, 'اتصلت (ما) الكافة بالفعل (قلّ) فكفّته عن طلب الفاعل وهيّأته للدخول على الجملة الفعلية.'],
  [EXAM_AR_ID, 'واحد مما يلي يأخذ ثلاثة مفاعيل:', '', 'ترك', 'أخبر', 'فتح', 'زعم', 2, false, 31, 'الفعل (أخبر) من الأفعال المتعدية إلى ثلاثة مفاعيل (أرى، أعلم، أنبأ، نبّأ، أخبر، خبّر، حدّث).'],
  [EXAM_AR_ID, '(قالوا لا ضير إنّا إلى ربنا منقلبون)، في الآية الكريمة:', '', 'فعل معتل', 'فعل صحيح', 'فعل صحيح وفعل معتل', 'فعلان معتلان', 1, false, 32, 'تحتوي الآية على فعل واحد فقط هو (قالوا) وأصله (قال)، وهو فعل معتل أجوف.'],
  [EXAM_AR_ID, 'يا أيها العلماء تواضعوا،،، المنادى في العبارة السابقة:', '', 'أي', 'اتحدوا', 'العلماء', 'الهاء', 1, false, 33, 'عند نداء ما فيه (أل) يُؤتى بـ (أيها)، فتكون (أيّ) منادى مبنياً على الضم في محل نصب، والهاء للتنبيه.'],
  [EXAM_AR_ID, 'حضر محمد وهو يضحك.... الواو في الجملة السابقة:', '', 'عطف', 'معية', 'استئناف', 'حال', 4, false, 34, 'الواو هنا واو الحال، والجملة الاسمية (هو يضحك) في محل نصب حال.'],
  [EXAM_AR_ID, 'قال الشاعر: متى تبعثوها تبعثوها ذميمة *** وتضر إذا ضريتموها فتضرم. بماذا شبه الشاعر الحرب في البيت الثاني:', '', 'الشر', 'النار', 'القسوة', 'الصخرة', 2, false, 35, 'شبّه زهير بن أبي سلمى الحرب بالنار التي تشتعل وتستعر (فتضرم) كلما أُوقدت.'],
  [EXAM_AR_ID, 'قال الشاعر: برز الثعلب يوماً في شعار الواعظينا ومشى في الأرض يهذي ويسب الماكرينا ويقول الحمد لله إله العالمينا. يتنكر الثعلب على شكل:', '', 'واعظ', 'ماكر', 'شاعر', 'زاهد', 1, false, 36, 'يُبيّن البيت أن الثعلب ظهر متنكراً في هيئة ولباس الواعظين الناصحين.'],
  [EXAM_AR_ID, 'وإذ قال إبراهيم: "رب اجعل هذا البلد آمناً، واجنبني وبنيّ أن نعبد الأصنام"، معنى "اجنبني" هو:', '', 'أبعدني', 'اجعلني', 'احمني', 'لا شيء مما ذكر صحيح', 1, false, 37, 'معنى (اجنبني) أي أبعدني وجنّبني الوقوع في عبادة الأصنام.'],
  [EXAM_AR_ID, 'كلمة (بحر) تُجمع على صيغة:', '', 'بحار', 'أبحُر', 'بحور', 'كل مما سبق', 4, false, 38, 'تُجمع كلمة (بحر) في اللغة العربية على: بحار، وأبحُر، وبحور.'],
  [EXAM_AR_ID, 'فإذ عبرت بي ساعة لا تعزني ولا صحبتني مُهجة تقبل الظلما، معنى (مُهجة):', '', 'ابن', 'ابنة', 'نفس', 'عدد', 3, false, 39, 'المُهجة في اللغة تعني الروح والنفس ودم القلب.'],
  [EXAM_AR_ID, 'يُكتب على بعض الوثائق (بدل فاقد) والصواب:', '', 'فقد', 'مفقد', 'مفقود', 'مفتقد', 3, false, 40, 'الصواب اللغوي هو (بدل مفقود) بصيغة اسم المفعول؛ لأن الوثيقة هي التي فُقدت.'],
  [EXAM_AR_ID, 'أحد الآتي من حروف الجزم:', '', 'لم', 'لن', 'لعل', 'كان', 1, false, 41, '(لم) حرف جزم ونفي وقلب يجزم الفعل المضارع، بينما (لن) حرف نصب، و(لعل) حرف ناسخ، و(كان) فعل ناسخ.'],
  [EXAM_AR_ID, 'روائية كويتية مشهورة:', '', 'أحلام مستغاني', 'فدوى طوقان', 'ليلى عثمان', 'زليخة أبو ريشة', 3, false, 42, 'ليلى العثمان روائية وأديبة كويتية بارزة (بينما أحلام مستغانمي جزائرية، وفدوى طوقان فلسطينية، وزليخة أبو ريشة أردنية).'],
  [EXAM_AR_ID, 'أوصيك بأن تحافظ على الدقائق فإن فعلت فالساعات ستحفظ نفسها، المقصود بـ "المحافظة على الدقائق" هو:', '', 'المعرفة الدقيقة بالأعداد', 'الدلالة على قصر العمر والزمان', 'المحافظة على الدقائق والوقت وإن صغر', 'جميع ما ذكر صحيح', 3, false, 43, 'تدل العبارة على أهمية استثمار الوقت والحفاظ على أجزائه الصغيرة حتى تتجمع وتُثمر.'],
  [EXAM_AR_ID, 'المقصود بـ "يوهب" في "والإنسان الذي يوهب 80 سنة من العمر" هو:', '', 'ينال', 'يعيش', 'يربح', 'يتمنى', 1, false, 44, 'يُوهب بمعنى يُعطى وينال من العمر.'],
  [EXAM_AR_ID, 'لفظة (مختار) في قولنا (سلمت على مختار القرية) هي:', '', 'اسم فاعل', 'اسم مفعول', 'صفة مشبّهة', 'صيغة مبالغة', 2, false, 45, 'كلمة (مُختار) هنا اسم مفعول من الفعل غير الثلاثي (اختار)؛ لأنه هو الذي وقع عليه اختيار أهل القرية.'],
  [EXAM_AR_ID, 'كلمة (النوّام) من الناحية الصرفية في قولنا: استيقظوا أيها النوّام:', '', 'اسم فاعل', 'اسم آلة', 'اسم مفعول', 'صيغة مبالغة', 1, false, 46, '(النوّام) جمع تكسير لمفرد (نائم) على وزن فاعل، فهي تُصنّف صرفياً ضمن اسم الفاعل.'],
];

const INITIAL_QUESTIONS: Question[] = RAW_QUESTIONS.map(
  ([
    exam_id,
    question_text_ar,
    question_text_en,
    option_a,
    option_b,
    option_c,
    option_d,
    correct_option,
    is_english,
    display_order,
    explanation,
  ], idx) => ({
    id: `q-${idx + 1}`,
    exam_id,
    question_text_ar,
    question_text_en,
    option_a,
    option_b,
    option_c,
    option_d,
    correct_option,
    is_english,
    display_order,
    explanation,
  })
);

const STORAGE_KEYS: Record<string, string> = {
  exams: 'bawsala_local_exams_v1',
  questions: 'bawsala_local_questions_v1',
  exam_attempts: 'bawsala_local_attempts_v1',
};

function readTable(table: string): Record<string, unknown>[] {
  try {
    const key = STORAGE_KEYS[table];
    if (key) {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    }
  } catch {
    // ignore storage read errors
  }
  if (table === 'exams') return INITIAL_EXAMS.map((e) => ({ ...e }));
  if (table === 'questions') return INITIAL_QUESTIONS.map((q) => ({ ...q }));
  return [];
}

function writeTable(table: string, rows: Record<string, unknown>[]) {
  try {
    const key = STORAGE_KEYS[table];
    if (key) {
      window.localStorage.setItem(key, JSON.stringify(rows));
    }
  } catch {
    // ignore storage write errors
  }
}

class LocalQueryBuilder implements PromiseLike<{ data: any; error: null }> {
  private table: string;
  private filters: Array<{ col: string; val: unknown }> = [];
  private sortBy: { col: string; ascending: boolean } | null = null;
  private op: 'select' | 'insert' | 'update' | 'delete' = 'select';
  private payload: any = null;

  constructor(table: string) {
    this.table = table;
  }

  select(_cols?: string) {
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push({ col, val });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.sortBy = { col, ascending: opts?.ascending ?? true };
    return this;
  }

  insert(rows: any) {
    this.op = 'insert';
    this.payload = Array.isArray(rows) ? rows : [rows];
    return this;
  }

  update(patch: any) {
    this.op = 'update';
    this.payload = patch;
    return this;
  }

  delete() {
    this.op = 'delete';
    return this;
  }

  single() {
    return this;
  }

  private execute(): { data: any; error: null } {
    let rows = readTable(this.table);
    const matches = (row: Record<string, unknown>) =>
      this.filters.every((f) => row[f.col] === f.val);

    if (this.op === 'insert') {
      const created = this.payload.map((item: any, i: number) => ({
        id: item.id ?? `${this.table}-${Date.now()}-${i}`,
        ...item,
      }));
      rows = [...rows, ...created];
      writeTable(this.table, rows);
      return { data: created, error: null };
    }

    if (this.op === 'update') {
      rows = rows.map((r) => (matches(r) ? { ...r, ...this.payload } : r));
      writeTable(this.table, rows);
      return { data: rows.filter(matches), error: null };
    }

    if (this.op === 'delete') {
      rows = rows.filter((r) => !matches(r));
      writeTable(this.table, rows);
      return { data: null, error: null };
    }

    let result = rows.filter(matches);
    if (this.sortBy) {
      const { col, ascending } = this.sortBy;
      result = [...result].sort((a, b) => {
        const av = a[col] as number | string;
        const bv = b[col] as number | string;
        if (av < bv) return ascending ? -1 : 1;
        if (av > bv) return ascending ? 1 : -1;
        return 0;
      });
    }
    return { data: result, error: null };
  }

  then<TResult1 = { data: any; error: null }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: null }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }
}

export const supabase = {
  from(table: string) {
    return new LocalQueryBuilder(table);
  },
};
