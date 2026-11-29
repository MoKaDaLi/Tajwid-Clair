import {
  ArabicLetterEntry,
  ComparativeRow,
  QuranicExample,
} from '../types/tajwid';

export const COMPARATIVE_ROWS: ComparativeRow[] = [
  {
    family: 'izhar',
    index: '01',
    title: { fr: 'Izhar · Éclaircissement', ar: 'الإظهار · البيان والوضوح' },
    titleAr: 'الإظهار',
    noon: {
      available: true,
      ruleName: { fr: 'Al-Izhar (Al-Halqi)', ar: 'الإظهار الحلقي' },
      arabicName: 'الإظهار الحلقي',
      ghunnaSummary: { fr: 'Sans ghunna prolongée', ar: 'بغير غنّة مطوّلة' },
      hasGhunna: 'no',
      description: {
        fr: 'Prononciation claire, nette et distincte du Noon Sakinah ou du Tanween, sans nasillement prolongé ni pause, devant les 6 lettres de la gorge.',
        ar: 'إخراج النون الساكنة أو التنوين من مخرجهما بوضوح وتفصيل من غير غنّة زائدة ولا سكت، إذا جاء بعدهما أحد حروف الحلق الستّة.',
      },
      lettersCountLabel: {
        fr: '6 lettres de la gorge',
        ar: '٦ أحرف حلقية',
      },
      letters: ['ء', 'هـ', 'ع', 'ح', 'غ', 'خ'],
      examples: [
        {
          arabic: 'مِنْ خَوْفٍ',
          transliteration: 'min khawfin',
          translation: { fr: 'contre la peur', ar: 'نون ساكنة تلتها خاء' },
          surahRef: { fr: 'Quraysh 106:4', ar: 'سورة قريش (١٠٦: ٤)' },
        },
        {
          arabic: 'سَمِيعٌ عَلِيمٌ',
          transliteration: 'samî‘un ‘alîmun',
          translation: { fr: 'Audient et Omniscient', ar: 'تنوين تلاه حرف العين' },
          surahRef: { fr: 'Al-Baqarah 2:127', ar: 'سورة البقرة (٢: ١٢٧)' },
        },
      ],
    },
    meem: {
      available: true,
      ruleName: { fr: 'Al-Izhar Ash-Shafawi', ar: 'الإظهار الشفوي' },
      arabicName: 'الإظهار الشفوي',
      ghunnaSummary: { fr: 'Sans ghunna prolongée', ar: 'بغير غنّة مطوّلة' },
      hasGhunna: 'no',
      description: {
        fr: 'Prononciation claire et nette du Meem Sakinah, sans ghunna prolongée, devant les 26 autres lettres de l’alphabet (toutes sauf م et ب).',
        ar: 'النطق بالميم الساكنة واضحةً بيّنةً من غير غنّة مطوّلة إذا أتى بعدها أي حرف من الحروف الستّة والعشرين الباقية (عدا الميم والباء).',
      },
      lettersCountLabel: {
        fr: '26 autres lettres (toutes sauf م et ب)',
        ar: '٢٦ حرفاً (جميع الحروف عدا م و ب)',
      },
      examples: [
        {
          arabic: 'عَلَيْهِمْ غَيْرِ',
          transliteration: '‘alayhim ghayri',
          translation: { fr: 'sur eux, non pas', ar: 'ميم ساكنة تلتها غين' },
          surahRef: { fr: 'Al-Fatihah 1:7', ar: 'سورة الفاتحة (١: ٧)' },
        },
        {
          arabic: 'لَكُمْ دِينُكُمْ',
          transliteration: 'lakum dînukum',
          translation: { fr: 'à vous votre religion', ar: 'ميم ساكنة تلتها دال' },
          surahRef: { fr: 'Al-Kafirun 109:6', ar: 'سورة الكافرون (١٠٩: ٦)' },
        },
      ],
      callout: {
        kind: 'alert',
        title: {
          fr: 'Point de vigilance : devant و (Waw) et ف (Fa)',
          ar: 'تنبيه شديد : عند حرفَي الواو (و) والفاء (ف)',
        },
        body: {
          fr: 'En raison de la proximité des points d’articulation labiaux, il faut veiller à bien fermer les lèvres sur le مْ devant و et ف afin de ne jamais le dissimuler (éviter un faux Ikhfa).',
          ar: 'لقرب مخرج الميم من الفاء واتّحاده مع الواو في الشفتين، يجب الحذر الشديد وإطباق الشفتين جيداً على الميم الساكنة كي لا تَنزلق إلى الإخفاء : « وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي ».',
        },
        examplesArabic: [
          { arabic: 'عَلَيْهِمْ وَلَا', transliteration: '‘alayhim wa lâ' },
          { arabic: 'هُمْ فِيهَا', transliteration: 'hum fîhâ' },
        ],
      },
    },
  },
  {
    family: 'idgham',
    index: '02',
    title: { fr: 'Idgham · Fusion', ar: 'الإدغام · الدمج والتداخل' },
    titleAr: 'الإدغام',
    noon: {
      available: true,
      ruleName: { fr: 'Al-Idgham', ar: 'الإدغام' },
      arabicName: 'الإدغام',
      ghunnaSummary: {
        fr: 'Avec ghunna (ي ن م و) · Sans ghunna (ل ر)',
        ar: 'بغنّة حركتين (ي ن م و) · وبغير غنّة (ل ر)',
      },
      hasGhunna: 'mixed',
      description: {
        fr: 'Fusion du Noon Sakinah ou du Tanween dans la lettre suivante parmi les 6 lettres réunies dans le mot يَرْمَلُون (ي ر م ل و ن).',
        ar: 'إدخال النون الساكنة أو التنوين في الحرف المتحرّك بعدهما بحيث يصيران حرفاً واحداً مشدّداً، وذلك عند الحروف الستّة المجموعة في « يَرْمَلُون ».',
      },
      lettersCountLabel: {
        fr: '6 lettres : يَرْمَلُون',
        ar: '٦ أحرف : يَرْمَلُون',
      },
      subGroups: [
        {
          title: {
            fr: 'Avec ghunna (2 temps) — Idgham bi-ghunna',
            ar: 'إدغام بغنّة (حركتان) — حروف « يَنْمُو »',
          },
          ghunna: true,
          letters: ['ي', 'ن', 'م', 'و'],
          mnemonic: 'يَنْمُو',
          example: {
            arabic: 'فَمَن يَعْمَلْ',
            transliteration: 'faman ya‘mal',
            translation: { fr: 'quiconque fait', ar: 'إدغام النون في الياء بغنّة' },
            surahRef: { fr: 'Az-Zalzalah 99:7', ar: 'سورة الزلزلة (٩٩: ٧)' },
          },
        },
        {
          title: {
            fr: 'Sans ghunna — Idgham bila-ghunna',
            ar: 'إدغام بغير غنّة (كامل) — اللام والراء',
          },
          ghunna: false,
          letters: ['ل', 'ر'],
          example: {
            arabic: 'مِن رَّبِّكَ',
            transliteration: 'mir-rabbika',
            translation: {
              fr: 'de la part de ton Seigneur',
              ar: 'إدغام النون في الراء بغير غنّة',
            },
            surahRef: { fr: 'Al-Kahf 18:27', ar: 'سورة الكهف (١٨: ٢٧)' },
          },
        },
      ],
      callout: {
        kind: 'exception',
        title: {
          fr: 'Exception : Al-Izhar Mutlaq (الإظهار المطلق)',
          ar: 'الاستثناء : الإظهار المطلق (في كلمة واحدة)',
        },
        body: {
          fr: 'Lorsque le Noon Sakinah et la lettre d’Idgham (ي ou و) se trouvent dans le même mot, on ne fusionne pas : on prononce le Noon clairement et sans ghunna. Il n’existe que 4 mots dans tout le Coran :',
          ar: 'إذا اجتمعت النون الساكنة مع الياء أو الواو في كلمة واحدة، يمتنع الإدغام وجوباً وتُظهر النون بغير غنّة محافظةً على بنية الكلمة. ولا يوجد في القرآن الكريم كلّه سوى أربع كلمات :',
        },
        examplesArabic: [
          { arabic: 'الدُّنْيَا', transliteration: 'ad-dunyâ' },
          { arabic: 'بُنْيَانٌ', transliteration: 'bunyânun' },
          { arabic: 'قِنْوَانٌ', transliteration: 'qinwânun' },
          { arabic: 'صِنْوَانٌ', transliteration: 'sinwânun' },
        ],
      },
    },
    meem: {
      available: true,
      ruleName: { fr: 'Al-Idgham Ash-Shafawi', ar: 'الإدغام الشفوي (المثلين الصغير)' },
      arabicName: 'الإدغام الشفوي (المثلين الصغير)',
      ghunnaSummary: { fr: 'Avec ghunna (2 temps)', ar: 'بغنّة كاملة (حركتان)' },
      hasGhunna: 'yes',
      description: {
        fr: 'Fusion complète du Meem Sakinah lorsqu’il est suivi d’un autre م (Mim) voyellé : les deux lettres se fondent en un seul Mim doublé avec shaddah (مْ + م ← مّ) accompagné d’une ghunna de 2 temps.',
        ar: 'إدغام الميم الساكنة في ميم متحرّكة تليها بحيث يصيران ميماً واحدة مشدّدة (مْ + م ← مّ) مع غنّة أكمل ما تكون بمقدار حركتين.',
      },
      lettersCountLabel: { fr: '1 lettre : م (Mim)', ar: 'حرف واحد : الميم (م)' },
      letters: ['م'],
      examples: [
        {
          arabic: 'لَهُم مَّغْفِرَةٌ',
          transliteration: 'lahum-maghfiratun',
          translation: { fr: 'ils auront un pardon', ar: 'إدغام الميم في مثلها بغنّة' },
          surahRef: { fr: 'Al-Ma’idah 5:9', ar: 'سورة المائدة (٥: ٩)' },
        },
        {
          arabic: 'لَكُم مَّا',
          transliteration: 'lakum-mâ',
          translation: { fr: 'pour vous ce qui', ar: 'إدغام الميم الساكنة في الميم' },
          surahRef: { fr: 'Al-Baqarah 2:29', ar: 'سورة البقرة (٢: ٢٩)' },
        },
      ],
    },
  },
  {
    family: 'ikhfa',
    index: '03',
    title: { fr: 'Ikhfa · Dissimulation', ar: 'الإخفاء · الستر والغُنّة' },
    titleAr: 'الإخفاء',
    noon: {
      available: true,
      ruleName: { fr: 'Al-Ikhfa (Al-Haqiqi)', ar: 'الإخفاء الحقيقي' },
      arabicName: 'الإخفاء الحقيقي',
      ghunnaSummary: { fr: 'Avec ghunna (2 temps)', ar: 'بغنّة كاملة (حركتان)' },
      hasGhunna: 'yes',
      description: {
        fr: 'Prononciation intermédiaire entre l’Izhar et l’Idgham, accompagnée d’une ghunna de 2 temps devant les 15 lettres restantes. La langue se place en position de la lettre suivante sans toucher le point d’articulation du Noon.',
        ar: 'النطق بالنون الساكنة أو التنوين بحالة متوسّطة بين الإظهار والإدغام، عاريةً عن التشديد، مع بقاء الغنّة بمقدار حركتين عند الحروف الخمسة عشر الباقية.',
      },
      lettersCountLabel: { fr: '15 lettres restantes', ar: '١٥ حرفاً متبقياً' },
      letters: [
        'ت',
        'ث',
        'ج',
        'د',
        'ذ',
        'ز',
        'س',
        'ش',
        'ص',
        'ض',
        'ط',
        'ظ',
        'ف',
        'ق',
        'ك',
      ],
      examples: [
        {
          arabic: 'مِن تَحْتِهَا',
          transliteration: 'min tahtihâ',
          translation: { fr: 'sous lesquels', ar: 'إخفاء النون عند التاء بغنّة مرقّقة' },
          surahRef: { fr: 'Al-Baqarah 2:25', ar: 'سورة البقرة (٢: ٢٥)' },
        },
        {
          arabic: 'أَنزَلْنَاهُ',
          transliteration: 'anzalnâhu',
          translation: {
            fr: 'Nous l’avons fait descendre',
            ar: 'إخفاء النون عند الزاي في كلمة واحدة',
          },
          surahRef: { fr: 'Al-Qadr 97:1', ar: 'سورة القدر (٩٧: ١)' },
        },
      ],
    },
    meem: {
      available: true,
      ruleName: { fr: 'Al-Ikhfa Ash-Shafawi', ar: 'الإخفاء الشفوي' },
      arabicName: 'الإخفاء الشفوي',
      ghunnaSummary: { fr: 'Avec ghunna (2 temps)', ar: 'بغنّة كاملة (حركتان)' },
      hasGhunna: 'yes',
      description: {
        fr: 'Dissimulation labiale du Meem Sakinah avec une ghunna de 2 temps devant la lettre ب (Ba) uniquement. Les lèvres se rejoignent légèrement sans pression excessive pendant la nasalisation.',
        ar: 'إخفاء الميم الساكنة مع غنّة بمقدار حركتين إذا جاء بعدها حرف الباء (ب) فقط، مع تلامس لطيف للشفتين دون كزّ أو ضغط شديد.',
      },
      lettersCountLabel: { fr: '1 lettre : ب (Ba)', ar: 'حرف واحد : الباء (ب)' },
      letters: ['ب'],
      examples: [
        {
          arabic: 'تَرْمِيهِم بِحِجَارَةٍ',
          transliteration: 'tarmîhim-bihijâratin',
          translation: {
            fr: 'leur lançant des pierres',
            ar: 'إخفاء الميم الساكنة عند الباء بغنّة',
          },
          surahRef: { fr: 'Al-Fil 105:4', ar: 'سورة الفيل (١٠٥: ٤)' },
        },
        {
          arabic: 'وَمَا هُم بِمُؤْمِنِينَ',
          transliteration: 'wa mâ hum-bimu’minîn',
          translation: {
            fr: 'mais ils ne sont pas croyants',
            ar: 'إخفاء الميم الساكنة عند الباء بغنّة',
          },
          surahRef: { fr: 'Al-Baqarah 2:8', ar: 'سورة البقرة (٢: ٨)' },
        },
      ],
    },
  },
  {
    family: 'iqlab',
    index: '04',
    title: { fr: 'Iqlab · Transformation', ar: 'الإقلاب · قلب النون ميماً' },
    titleAr: 'الإقلاب',
    noon: {
      available: true,
      ruleName: { fr: 'Al-Iqlab', ar: 'الإقلاب' },
      arabicName: 'الإقلاب',
      ghunnaSummary: { fr: 'Avec ghunna (2 temps)', ar: 'بغنّة كاملة (حركتان)' },
      hasGhunna: 'yes',
      description: {
        fr: 'Transformation du Noon Sakinah ou du Tanween en un Mim léger dissimulé avec une ghunna de 2 temps lorsqu’il est suivi de la lettre ب (Ba). Dans le Mushaf, un petit « مـ » au-dessus du Noon signale cette règle.',
        ar: 'قلب النون الساكنة أو التنوين ميماً مخفاةً مع غنّة بمقدار حركتين إذا جاء بعدهما حرف الباء (ب) فقط، ويُشار إليه في المصحف بميم صغيرة (مـ) فوق النون.',
      },
      lettersCountLabel: { fr: '1 lettre : ب (Ba)', ar: 'حرف واحد : الباء (ب)' },
      letters: ['ب'],
      examples: [
        {
          arabic: 'مِن بَعْدِ',
          transliteration: 'mim-ba‘di',
          translation: { fr: 'après', ar: 'قلب النون الساكنة ميماً مخفاة عند الباء' },
          surahRef: { fr: 'Al-Baqarah 2:27', ar: 'سورة البقرة (٢: ٢٧)' },
        },
        {
          arabic: 'سَمِيعٌ بَصِيرٌ',
          transliteration: 'samî‘um-basîrun',
          translation: {
            fr: 'Audient et Clairvoyant',
            ar: 'قلب التنوين ميماً مخفاة عند الباء',
          },
          surahRef: { fr: 'Al-Hajj 22:75', ar: 'سورة الحج (٢٢: ٧٥)' },
        },
      ],
    },
    meem: {
      available: false,
      ruleName: { fr: 'Aucune règle équivalente', ar: 'لا يوجد حكم مقابل' },
      arabicName: '',
      ghunnaSummary: { fr: 'Non applicable', ar: 'غير منطبق' },
      hasGhunna: 'no',
      description: { fr: '', ar: '' },
      lettersCountLabel: { fr: '', ar: '' },
      unavailableText: {
        fr: 'Le Meem Sakinah (مْ) porte déjà une articulation labiale : il ne se transforme pas en une autre lettre. Devant ب, il suit l’Ikhfa Ash-Shafawi.',
        ar: 'الميم الساكنة (مْ) حرف شفوي بالأصل فلا تنقلب إلى حرف آخر؛ وعند التقائها بحرف الباء يُطبّق حكم الإخفاء الشفوي مباشرة.',
      },
    },
  },
];

// Bilingual helper builders for the 28 Arabic letters
const meemIzharBase = (
  letterFr: string,
  letterAr: string,
  example: QuranicExample,
  isAlert = false
) => ({
  family: 'izhar' as const,
  ruleName: { fr: 'Al-Izhar Ash-Shafawi', ar: 'الإظهار الشفوي' },
  arabicName: 'الإظهار الشفوي',
  hasGhunna: false,
  ghunnaLabel: { fr: 'Sans ghunna prolongée', ar: 'بغير غنّة مطوّلة' },
  explanation: {
    fr: `La lettre ${letterFr} fait partie des 26 lettres de l’Izhar Ash-Shafawi (toutes les lettres sauf م et ب). Le Meem Sakinah se prononce donc clairement et sans nasillement prolongé.`,
    ar: `حرف ${letterAr} من الحروف الستّة والعشرين الخاصّة بالإظهار الشفوي (كل الحروف عدا الميم والباء)، فتُنطق الميم الساكنة واضحةً من غير غنّة مطوّلة.`,
  },
  articulationTip: isAlert
    ? {
        fr: `Attention particulière : fermez nettement les lèvres sur le مْ avant de passer au ${letterFr} afin d’éviter toute dissimulation involontaire.`,
        ar: `تنبيه مهم : أطبق الشفتين بإحكام ووضوح على الميم الساكنة قبل النطق بحرف ${letterAr} حتى لا تَنقلب إلى إخفاء غير مقصود.`,
      }
    : {
        fr: `Fermez naturellement les lèvres pour articuler un مْ net, puis enchaînez directement avec le ${letterFr} sans retenir le son dans le nez.`,
        ar: `أطبق الشفتين برفق لإظهار الميم الساكنة صافيةً، ثم انتقل مباشرةً إلى حرف ${letterAr} دون إطالة الصوت في الخيشوم.`,
      },
  example,
  ...(isAlert
    ? {
        specialNote: {
          kind: 'alert' as const,
          title: {
            fr: 'Vigilance labiale (و et ف)',
            ar: 'تحذير شفوي خاص (الواو والفاء)',
          },
          body: {
            fr: `La lettre ${letterFr} partage une zone d’articulation très proche des lèvres avec le Meem. Veillez à bien marquer la fermeture des lèvres pour que l’Izhar reste parfaitement clair.`,
            ar: `يشترك حرف ${letterAr} أو يقترب كثيراً من مخرج الميم في الشفتين؛ لذا يجب الاعتناء الشديد بإظهار الميم الساكنة كاملةً قبله.`,
          },
        },
      }
    : {}),
});

const noonIzharBase = (
  letterFr: string,
  letterAr: string,
  throatFr: string,
  throatAr: string,
  example: QuranicExample
) => ({
  family: 'izhar' as const,
  ruleName: { fr: 'Al-Izhar (Al-Halqi)', ar: 'الإظهار الحلقي' },
  arabicName: 'الإظهار الحلقي',
  hasGhunna: false,
  ghunnaLabel: { fr: 'Sans ghunna prolongée', ar: 'بغير غنّة مطوّلة' },
  explanation: {
    fr: `La lettre ${letterFr} appartient aux 6 lettres de la gorge (${throatFr}). Le Noon Sakinah ou le Tanween se prononce donc clairement et nettement, sans allonger la ghunna.`,
    ar: `حرف ${letterAr} أحد حروف الحلق الستّة (${throatAr})، لذا تُظهر النون الساكنة أو التنوين نطقاً واضحاً من غير غنّة مطوّلة ولا سكت.`,
  },
  articulationTip: {
    fr: `Touchez brièvement la racine des incisives supérieures avec la pointe de la langue pour prononcer un « n » clair, puis enchaînez sans pause sur ${letterFr}.`,
    ar: `قرّب طرف اللسان إلى أصول الثنايا العليا لإخراج نون صافية، ثم انتقل فوراً إلى ${letterAr} دون توقّف أو تطويل.`,
  },
  example,
});

const noonIkhfaBase = (
  letterFr: string,
  letterAr: string,
  heavy: boolean,
  example: QuranicExample
) => ({
  family: 'ikhfa' as const,
  ruleName: { fr: 'Al-Ikhfa (Al-Haqiqi)', ar: 'الإخفاء الحقيقي' },
  arabicName: 'الإخفاء الحقيقي',
  hasGhunna: true,
  ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
  explanation: {
    fr: `La lettre ${letterFr} fait partie des 15 lettres d’Al-Ikhfa. On dissimule le son du Noon Sakinah ou du Tanween avec une ghunna de 2 temps en préparant la bouche pour ${letterFr}.`,
    ar: `حرف ${letterAr} من الحروف الخمسة عشر الخاصّة بالإخفاء الحقيقي؛ فتُخفى النون الساكنة أو التنوين مع غنّة بمقدار حركتين وتهيئة الفم لمخرج ${letterAr}.`,
  },
  articulationTip: heavy
    ? {
        fr: `Lettre emphatique (Tafkhim) : la ghunna de 2 temps adopte une résonance pleine et grave, la langue se préparant déjà à prononcer ${letterFr}.`,
        ar: `حرف استعلاء (مفخّم) : تُفخّم غنّة الإخفاء بمقدار حركتين مع ارتفاع أقصى اللسان استعداداً للنطق بحرف ${letterAr}.`,
      }
    : {
        fr: `Lettre fine (Tarqiq) : la ghunna de 2 temps reste légère et douce, sans que la pointe de la langue ne colle au palais sur le Noon.`,
        ar: `حرف استفال (مرقّق) : تُرقّق غنّة الإخفاء بمقدار حركتين دون إلصاق طرف اللسان في مخرج النون.`,
      },
  example,
});

export const ARABIC_LETTERS: ArabicLetterEntry[] = [
  {
    id: 'hamza',
    char: 'ء',
    displayChar: 'ء / أ',
    nameFr: 'Hamza (Alif)',
    nameAr: 'همزة',
    makhrajShort: { fr: 'Fond de la gorge', ar: 'أقصى الحلق' },
    noon: noonIzharBase('ء (Hamza)', 'الهمزة (ء)', 'fond de la gorge', 'أقصى الحلق', {
      arabic: 'مَنْ آمَنَ',
      transliteration: 'man âmana',
      translation: { fr: 'quiconque croit', ar: 'إظهار النون الساكنة عند الهمزة' },
      surahRef: { fr: 'Al-Baqarah 2:62', ar: 'سورة البقرة (٢: ٦٢)' },
    }),
    meem: meemIzharBase('ء (Hamza)', 'الهمزة (ء)', {
      arabic: 'عَلَيْهِمْ أَأَنذَرْتَهُمْ',
      transliteration: '‘alayhim a’andhartahum',
      translation: {
        fr: 'pour eux que tu les avertisses',
        ar: 'إظهار الميم الساكنة عند الهمزة',
      },
      surahRef: { fr: 'Al-Baqarah 2:6', ar: 'سورة البقرة (٢: ٦)' },
    }),
  },
  {
    id: 'ba',
    char: 'ب',
    displayChar: 'ب',
    nameFr: 'Ba',
    nameAr: 'باء',
    makhrajShort: { fr: 'Les deux lèvres', ar: 'الشفتان' },
    noon: {
      family: 'iqlab',
      ruleName: { fr: 'Al-Iqlab', ar: 'الإقلاب' },
      arabicName: 'الإقلاب',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'Devant la lettre ب (Ba), unique lettre d’Al-Iqlab, le Noon Sakinah ou le Tanween se transforme en un Mim léger dissimulé accompagné d’une ghunna de 2 temps.',
        ar: 'الباء (ب) هي الحرف الوحيد لحكم الإقلاب؛ حيث تنقلب النون الساكنة أو التنوين ميماً مخفاةً مع غنّة بمقدار حركتين.',
      },
      articulationTip: {
        fr: 'Rapprochez légèrement les lèvres sans les serrer fortement pour faire résonner un « m » nasal pendant 2 temps, puis relâchez sur le ب.',
        ar: 'تُلامس الشفتان برفق من غير كزّ شديد لإخراج غنّة الميم المقلوبة حركتين، ثم يُنطق بالباء واضحةً.',
      },
      example: {
        arabic: 'مِن بَعْدِ',
        transliteration: 'mim-ba‘di',
        translation: { fr: 'après', ar: 'قلب النون ميماً مخفاة عند الباء' },
        surahRef: { fr: 'Al-Baqarah 2:27', ar: 'سورة البقرة (٢: ٢٧)' },
      },
    },
    meem: {
      family: 'ikhfa',
      ruleName: { fr: 'Al-Ikhfa Ash-Shafawi', ar: 'الإخفاء الشفوي' },
      arabicName: 'الإخفاء الشفوي',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'Devant la lettre ب (Ba), unique lettre de l’Ikhfa Ash-Shafawi, le Meem Sakinah est dissimulé labialement avec une ghunna de 2 temps.',
        ar: 'الباء (ب) هي الحرف الوحيد للإخفاء الشفوي؛ فتُخفى الميم الساكنة عندها مع غنّة بمقدار حركتين.',
      },
      articulationTip: {
        fr: 'Maintenez un contact très doux entre les lèvres pendant les 2 temps de ghunna avant d’articuler clairement le ب.',
        ar: 'تُطبق الشفتان برفق ولطف أثناء أداء الغنّة حركتين، ثم يُنطق بحرف الباء صافياً.',
      },
      example: {
        arabic: 'تَرْمِيهِم بِحِجَارَةٍ',
        transliteration: 'tarmîhim-bihijâratin',
        translation: {
          fr: 'leur lançant des pierres',
          ar: 'إخفاء الميم الساكنة عند الباء بغنّة',
        },
        surahRef: { fr: 'Al-Fil 105:4', ar: 'سورة الفيل (١٠٥: ٤)' },
      },
    },
  },
  {
    id: 'ta',
    char: 'ت',
    displayChar: 'ت',
    nameFr: 'Ta',
    nameAr: 'تاء',
    makhrajShort: { fr: 'Pointe de la langue', ar: 'طرف اللسان مع أصول الثنايا' },
    noon: noonIkhfaBase('ت (Ta)', 'التاء (ت)', false, {
      arabic: 'مِن تَحْتِهَا',
      transliteration: 'min tahtihâ',
      translation: { fr: 'sous lesquels', ar: 'إخفاء النون عند التاء' },
      surahRef: { fr: 'Al-Baqarah 2:25', ar: 'سورة البقرة (٢: ٢٥)' },
    }),
    meem: meemIzharBase('ت (Ta)', 'التاء (ت)', {
      arabic: 'أَلَمْ تَرَ',
      transliteration: 'alam tara',
      translation: { fr: 'n’as-tu pas vu', ar: 'إظهار الميم الساكنة عند التاء' },
      surahRef: { fr: 'Al-Fil 105:1', ar: 'سورة الفيل (١٠٥: ١)' },
    }),
  },
  {
    id: 'tha',
    char: 'ث',
    displayChar: 'ث',
    nameFr: 'Tha',
    nameAr: 'ثاء',
    makhrajShort: { fr: 'Bout de la langue / dents', ar: 'طرف اللسان مع أطراف الثنايا' },
    noon: noonIkhfaBase('ث (Tha)', 'الثاء (ث)', false, {
      arabic: 'مِن ثَمَرَةٍ',
      transliteration: 'min thamaratin',
      translation: { fr: 'd’un fruit', ar: 'إخفاء النون عند الثاء' },
      surahRef: { fr: 'Al-Baqarah 2:25', ar: 'سورة البقرة (٢: ٢٥)' },
    }),
    meem: meemIzharBase('ث (Tha)', 'الثاء (ث)', {
      arabic: 'أَمْثَالُكُمْ',
      transliteration: 'amthâlukum',
      translation: {
        fr: 'des communautés semblables à vous',
        ar: 'إظهار الميم الساكنة عند الثاء',
      },
      surahRef: { fr: 'Al-An‘am 6:38', ar: 'سورة الأنعام (٦: ٣٨)' },
    }),
  },
  {
    id: 'jim',
    char: 'ج',
    displayChar: 'ج',
    nameFr: 'Jim',
    nameAr: 'جيم',
    makhrajShort: { fr: 'Milieu de la langue', ar: 'وسط اللسان' },
    noon: noonIkhfaBase('ج (Jim)', 'الجيم (ج)', false, {
      arabic: 'مِن جُوعٍ',
      transliteration: 'min jû‘in',
      translation: { fr: 'contre la faim', ar: 'إخفاء النون عند الجيم' },
      surahRef: { fr: 'Quraysh 106:4', ar: 'سورة قريش (١٠٦: ٤)' },
    }),
    meem: meemIzharBase('ج (Jim)', 'الجيم (ج)', {
      arabic: 'لَهُمْ جَنَّاتٌ',
      transliteration: 'lahum jannâtun',
      translation: { fr: 'ils auront des jardins', ar: 'إظهار الميم عند الجيم' },
      surahRef: { fr: 'Al-Buruj 85:11', ar: 'سورة البروج (٨٥: ١١)' },
    }),
  },
  {
    id: 'ha_throat',
    char: 'ح',
    displayChar: 'ح',
    nameFr: 'Ha (gorge)',
    nameAr: 'حاء',
    makhrajShort: { fr: 'Milieu de la gorge', ar: 'وسط الحلق' },
    noon: noonIzharBase('ح (Ha)', 'الحاء (ح)', 'milieu de la gorge', 'وسط الحلق', {
      arabic: 'مِنْ حَكِيمٍ',
      transliteration: 'min hakîmin',
      translation: { fr: 'd’un Sage', ar: 'إظهار النون عند الحاء' },
      surahRef: { fr: 'Fussilat 41:42', ar: 'سورة فصّلت (٤١: ٤٢)' },
    }),
    meem: meemIzharBase('ح (Ha)', 'الحاء (ح)', {
      arabic: 'عَلَيْهِمْ حَافِظِينَ',
      transliteration: '‘alayhim hâfizîn',
      translation: { fr: 'comme gardiens sur eux', ar: 'إظهار الميم عند الحاء' },
      surahRef: { fr: 'Al-Mutaffifin 83:33', ar: 'سورة المطفّفين (٨٣: ٣٣)' },
    }),
  },
  {
    id: 'kha',
    char: 'خ',
    displayChar: 'خ',
    nameFr: 'Kha',
    nameAr: 'خاء',
    makhrajShort: { fr: 'Haut de la gorge', ar: 'أدنى الحلق' },
    noon: noonIzharBase('خ (Kha)', 'الخاء (خ)', 'haut de la gorge', 'أدنى الحلق', {
      arabic: 'مِنْ خَوْفٍ',
      transliteration: 'min khawfin',
      translation: { fr: 'contre la peur', ar: 'إظهار النون عند الخاء' },
      surahRef: { fr: 'Quraysh 106:4', ar: 'سورة قريش (١٠٦: ٤)' },
    }),
    meem: meemIzharBase('خ (Kha)', 'الخاء (خ)', {
      arabic: 'هُمْ خَيْرُ الْبَرِيَّةِ',
      transliteration: 'hum khayru-l-bariyyah',
      translation: {
        fr: 'ce sont eux les meilleurs de la création',
        ar: 'إظهار الميم عند الخاء',
      },
      surahRef: { fr: 'Al-Bayyinah 98:7', ar: 'سورة البيّنة (٩٨: ٧)' },
    }),
  },
  {
    id: 'dal',
    char: 'د',
    displayChar: 'د',
    nameFr: 'Dal',
    nameAr: 'دال',
    makhrajShort: { fr: 'Pointe de la langue', ar: 'طرف اللسان مع أصول الثنايا' },
    noon: noonIkhfaBase('د (Dal)', 'الدال (د)', false, {
      arabic: 'مِن دُونِ اللَّهِ',
      transliteration: 'min dûni-llâhi',
      translation: { fr: 'en dehors d’Allah', ar: 'إخفاء النون عند الدال' },
      surahRef: { fr: 'Al-Baqarah 2:23', ar: 'سورة البقرة (٢: ٢٣)' },
    }),
    meem: meemIzharBase('د (Dal)', 'الدال (د)', {
      arabic: 'لَكُمْ دِينُكُمْ',
      transliteration: 'lakum dînukum',
      translation: { fr: 'à vous votre religion', ar: 'إظهار الميم عند الدال' },
      surahRef: { fr: 'Al-Kafirun 109:6', ar: 'سورة الكافرون (١٠٩: ٦)' },
    }),
  },
  {
    id: 'dhal',
    char: 'ذ',
    displayChar: 'ذ',
    nameFr: 'Dhal',
    nameAr: 'ذال',
    makhrajShort: { fr: 'Bout de la langue / dents', ar: 'طرف اللسان مع أطراف الثنايا' },
    noon: noonIkhfaBase('ذ (Dhal)', 'الذال (ذ)', false, {
      arabic: 'مِن ذَهَبٍ',
      transliteration: 'min dhahabin',
      translation: { fr: 'd’or', ar: 'إخفاء النون عند الذال' },
      surahRef: { fr: 'Al-Kahf 18:31', ar: 'سورة الكهف (١٨: ٣١)' },
    }),
    meem: meemIzharBase('ذ (Dhal)', 'الذال (ذ)', {
      arabic: 'لَهُمْ ذِكْرَاهُمْ',
      transliteration: 'lahum dhikrâhum',
      translation: { fr: 'leur rappel', ar: 'إظهار الميم عند الذال' },
      surahRef: { fr: 'Muhammad 47:18', ar: 'سورة محمّد (٤٧: ١٨)' },
    }),
  },
  {
    id: 'ra',
    char: 'ر',
    displayChar: 'ر',
    nameFr: 'Ra',
    nameAr: 'راء',
    makhrajShort: { fr: 'Pointe de la langue', ar: 'طرف اللسان مع اللثة' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham sans ghunna', ar: 'الإدغام بغير غنّة' },
      arabicName: 'الإدغام بغير غنّة',
      hasGhunna: false,
      ghunnaLabel: { fr: 'Sans ghunna', ar: 'بغير غنّة' },
      explanation: {
        fr: 'La lettre ر (Ra) fait partie des lettres d’Al-Idgham (يَرْمَلُون), et plus précisément du duo ل et ر où la fusion est totale et sans ghunna.',
        ar: 'الراء (ر) من حروف الإدغام « يَرْمَلُون »، وتختص مع اللام بالإدغام الكامل بغير غنّة؛ حيث يذهب صوت النون والغنّة تماماً.',
      },
      articulationTip: {
        fr: 'Faites disparaître complètement le son du Noon (et toute nasalisation) pour prononcer directement un ر doublé et net.',
        ar: 'انتقل من الحركة السابقة إلى راء مشدّدة صافية مباشرةً دون أي أثر لصوت الخيشوم.',
      },
      example: {
        arabic: 'مِن رَّبِّكَ',
        transliteration: 'mir-rabbika',
        translation: {
          fr: 'de la part de ton Seigneur',
          ar: 'إدغام كامل بغير غنّة في الراء',
        },
        surahRef: { fr: 'Al-Kahf 18:27', ar: 'سورة الكهف (١٨: ٢٧)' },
      },
    },
    meem: meemIzharBase('ر (Ra)', 'الراء (ر)', {
      arabic: 'عَلَيْهِمْ رَبُّهُم',
      transliteration: '‘alayhim rabbuhum',
      translation: { fr: 'leur Seigneur sur eux', ar: 'إظهار الميم عند الراء' },
      surahRef: { fr: 'Ash-Shams 91:14', ar: 'سورة الشمس (٩١: ١٤)' },
    }),
  },
  {
    id: 'zay',
    char: 'ز',
    displayChar: 'ز',
    nameFr: 'Zay',
    nameAr: 'زاي',
    makhrajShort: { fr: 'Pointe de la langue', ar: 'طرف اللسان (حرف صفير)' },
    noon: noonIkhfaBase('ز (Zay)', 'الزاي (ز)', false, {
      arabic: 'أَنزَلْنَاهُ',
      transliteration: 'anzalnâhu',
      translation: { fr: 'Nous l’avons fait descendre', ar: 'إخفاء النون عند الزاي' },
      surahRef: { fr: 'Al-Qadr 97:1', ar: 'سورة القدر (٩٧: ١)' },
    }),
    meem: meemIzharBase('ز (Zay)', 'الزاي (ز)', {
      arabic: 'أَمْ زَاغَتْ',
      transliteration: 'am zâghat',
      translation: {
        fr: 'ou bien [nos regards] ont-ils dévié',
        ar: 'إظهار الميم عند الزاي',
      },
      surahRef: { fr: 'Sad 38:63', ar: 'سورة ص (٣٨: ٦٣)' },
    }),
  },
  {
    id: 'sin',
    char: 'س',
    displayChar: 'س',
    nameFr: 'Sin',
    nameAr: 'سين',
    makhrajShort: { fr: 'Pointe de la langue', ar: 'طرف اللسان (حرف صفير)' },
    noon: noonIkhfaBase('س (Sin)', 'السين (س)', false, {
      arabic: 'الْإِنسَانَ',
      transliteration: 'al-insâna',
      translation: { fr: 'l’être humain', ar: 'إخفاء النون عند السين' },
      surahRef: { fr: 'Al-‘Alaq 96:2', ar: 'سورة العلق (٩٦: ٢)' },
    }),
    meem: meemIzharBase('س (Sin)', 'السين (س)', {
      arabic: 'فَوْقَكُمْ سَبْعًا',
      transliteration: 'fawqakum sab‘an',
      translation: {
        fr: 'au-dessus de vous sept [cieux]',
        ar: 'إظهار الميم عند السين',
      },
      surahRef: { fr: 'An-Naba 78:12', ar: 'سورة النبأ (٧٨: ١٢)' },
    }),
  },
  {
    id: 'shin',
    char: 'ش',
    displayChar: 'ش',
    nameFr: 'Shin',
    nameAr: 'شين',
    makhrajShort: { fr: 'Milieu de la langue', ar: 'وسط اللسان' },
    noon: noonIkhfaBase('ش (Shin)', 'الشين (ش)', false, {
      arabic: 'مِن شَرِّ',
      transliteration: 'min sharri',
      translation: { fr: 'contre le mal', ar: 'إخفاء النون عند الشين' },
      surahRef: { fr: 'Al-Falaq 113:2', ar: 'سورة الفلق (١١٣: ٢)' },
    }),
    meem: meemIzharBase('ش (Shin)', 'الشين (ش)', {
      arabic: 'هُمْ شَرُّ الْبَرِيَّةِ',
      transliteration: 'hum sharru-l-bariyyah',
      translation: {
        fr: 'ce sont eux les pires de la création',
        ar: 'إظهار الميم عند الشين',
      },
      surahRef: { fr: 'Al-Bayyinah 98:6', ar: 'سورة البيّنة (٩٨: ٦)' },
    }),
  },
  {
    id: 'sad',
    char: 'ص',
    displayChar: 'ص',
    nameFr: 'Sad',
    nameAr: 'صاد',
    makhrajShort: { fr: 'Pointe de la langue (emph.)', ar: 'طرف اللسان (حرف استعلاء)' },
    noon: noonIkhfaBase('ص (Sad)', 'الصاد (ص)', true, {
      arabic: 'عَن صَلَاتِهِمْ',
      transliteration: '‘an salâtihim',
      translation: { fr: 'de leur prière', ar: 'إخفاء النون عند الصاد بغنّة مفخّمة' },
      surahRef: { fr: 'Al-Ma‘un 107:5', ar: 'سورة الماعون (١٠٧: ٥)' },
    }),
    meem: meemIzharBase('ص (Sad)', 'الصاد (ص)', {
      arabic: 'كُنتُمْ صَادِقِينَ',
      transliteration: 'kuntum sâdiqîn',
      translation: { fr: 'si vous êtes véridiques', ar: 'إظهار الميم عند الصاد' },
      surahRef: { fr: 'Al-Baqarah 2:23', ar: 'سورة البقرة (٢: ٢٣)' },
    }),
  },
  {
    id: 'dad',
    char: 'ض',
    displayChar: 'ض',
    nameFr: 'Dad',
    nameAr: 'ضاد',
    makhrajShort: { fr: 'Bord de la langue (emph.)', ar: 'حافة اللسان مع الأضراس' },
    noon: noonIkhfaBase('ض (Dad)', 'الضاد (ض)', true, {
      arabic: 'مِن ضَعْفٍ',
      transliteration: 'min da‘fin',
      translation: { fr: 'de faiblesse', ar: 'إخفاء النون عند الضاد بغنّة مفخّمة' },
      surahRef: { fr: 'Ar-Rum 30:54', ar: 'سورة الروم (٣٠: ٥٤)' },
    }),
    meem: meemIzharBase('ض (Dad)', 'الضاد (ض)', {
      arabic: 'وَامْضُوا',
      transliteration: 'wamdû',
      translation: { fr: 'et poursuivez votre route', ar: 'إظهار الميم عند الضاد' },
      surahRef: { fr: 'Al-Hijr 15:65', ar: 'سورة الحجر (١٥: ٦٥)' },
    }),
  },
  {
    id: 'ta_heavy',
    char: 'ط',
    displayChar: 'ط',
    nameFr: 'Ta (emph.)',
    nameAr: 'طاء',
    makhrajShort: { fr: 'Pointe de la langue (emph.)', ar: 'طرف اللسان (حرف استعلاء)' },
    noon: noonIkhfaBase('ط (Ta emphatique)', 'الطاء (ط)', true, {
      arabic: 'مِن طِينٍ',
      transliteration: 'min tînin',
      translation: { fr: 'd’argile', ar: 'إخفاء النون عند الطاء بغنّة مفخّمة' },
      surahRef: { fr: 'Al-An‘am 6:2', ar: 'سورة الأنعام (٦: ٢)' },
    }),
    meem: meemIzharBase('ط (Ta emphatique)', 'الطاء (ط)', {
      arabic: 'عَلَيْهِمْ طَيْرًا',
      transliteration: '‘alayhim tayran',
      translation: { fr: 'sur eux des oiseaux', ar: 'إظهار الميم عند الطاء' },
      surahRef: { fr: 'Al-Fil 105:3', ar: 'سورة الفيل (١٠٥: ٣)' },
    }),
  },
  {
    id: 'dha_heavy',
    char: 'ظ',
    displayChar: 'ظ',
    nameFr: 'Dha (emph.)',
    nameAr: 'ظاء',
    makhrajShort: { fr: 'Bout de la langue (emph.)', ar: 'طرف اللسان مع الثنايا (مفخّم)' },
    noon: noonIkhfaBase('ظ (Dha emphatique)', 'الظاء (ظ)', true, {
      arabic: 'مِن ظَهِيرٍ',
      transliteration: 'min zahîrin',
      translation: { fr: 'aucun soutien', ar: 'إخفاء النون عند الظاء بغنّة مفخّمة' },
      surahRef: { fr: 'Saba 34:22', ar: 'سورة سبأ (٣٤: ٢٢)' },
    }),
    meem: meemIzharBase('ظ (Dha emphatique)', 'الظاء (ظ)', {
      arabic: 'وَأَنتُمْ ظَالِمُونَ',
      transliteration: 'wa antum zâlimûn',
      translation: {
        fr: 'alors que vous étiez injustes',
        ar: 'إظهار الميم عند الظاء',
      },
      surahRef: { fr: 'Al-Baqarah 2:51', ar: 'سورة البقرة (٢: ٥١)' },
    }),
  },
  {
    id: 'ayn',
    char: 'ع',
    displayChar: 'ع',
    nameFr: '‘Ayn',
    nameAr: 'عين',
    makhrajShort: { fr: 'Milieu de la gorge', ar: 'وسط الحلق' },
    noon: noonIzharBase('ع (‘Ayn)', 'العين (ع)', 'milieu de la gorge', 'وسط الحلق', {
      arabic: 'أَنْعَمْتَ',
      transliteration: 'an‘amta',
      translation: { fr: 'Tu as comblé de bienfaits', ar: 'إظهار النون عند العين' },
      surahRef: { fr: 'Al-Fatihah 1:7', ar: 'سورة الفاتحة (١: ٧)' },
    }),
    meem: meemIzharBase('ع (‘Ayn)', 'العين (ع)', {
      arabic: 'لَهُمْ عَذَابٌ',
      transliteration: 'lahum ‘adhâbun',
      translation: { fr: 'ils auront un châtiment', ar: 'إظهار الميم عند العين' },
      surahRef: { fr: 'Al-Baqarah 2:7', ar: 'سورة البقرة (٢: ٧)' },
    }),
  },
  {
    id: 'ghayn',
    char: 'غ',
    displayChar: 'غ',
    nameFr: 'Ghayn',
    nameAr: 'غين',
    makhrajShort: { fr: 'Haut de la gorge', ar: 'أدنى الحلق' },
    noon: noonIzharBase('غ (Ghayn)', 'الغين (غ)', 'haut de la gorge', 'أدنى الحلق', {
      arabic: 'مِنْ غِلٍّ',
      transliteration: 'min ghillin',
      translation: { fr: 'de rancœur', ar: 'إظهار النون عند الغين' },
      surahRef: { fr: 'Al-A‘raf 7:43', ar: 'سورة الأعراف (٧: ٤٣)' },
    }),
    meem: meemIzharBase('غ (Ghayn)', 'الغين (غ)', {
      arabic: 'عَلَيْهِمْ غَيْرِ',
      transliteration: '‘alayhim ghayri',
      translation: { fr: 'sur eux, non pas', ar: 'إظهار الميم عند الغين' },
      surahRef: { fr: 'Al-Fatihah 1:7', ar: 'سورة الفاتحة (١: ٧)' },
    }),
  },
  {
    id: 'fa',
    char: 'ف',
    displayChar: 'ف',
    nameFr: 'Fa',
    nameAr: 'فاء',
    makhrajShort: {
      fr: 'Lèvre inférieure / incisives',
      ar: 'بطن الشفة السفلى مع أطراف الثنايا',
    },
    noon: noonIkhfaBase('ف (Fa)', 'الفاء (ف)', false, {
      arabic: 'انفَطَرَتْ',
      transliteration: 'infatarat',
      translation: { fr: 'se fendra', ar: 'إخفاء النون عند الفاء' },
      surahRef: { fr: 'Al-Infitar 82:1', ar: 'سورة الانفطار (٨٢: ١)' },
    }),
    meem: meemIzharBase(
      'ف (Fa)',
      'الفاء (ف)',
      {
        arabic: 'هُمْ فِيهَا',
        transliteration: 'hum fîhâ',
        translation: { fr: 'ils y demeureront', ar: 'إظهار شفوي مع الحذر عند الفاء' },
        surahRef: { fr: 'Al-Baqarah 2:39', ar: 'سورة البقرة (٢: ٣٩)' },
      },
      true
    ),
  },
  {
    id: 'qaf',
    char: 'ق',
    displayChar: 'ق',
    nameFr: 'Qaf',
    nameAr: 'قاف',
    makhrajShort: { fr: 'Fond de la langue (emph.)', ar: 'أقصى اللسان (حرف استعلاء)' },
    noon: noonIkhfaBase('ق (Qaf)', 'القاف (ق)', true, {
      arabic: 'مِن قَبْلُ',
      transliteration: 'min qablu',
      translation: { fr: 'auparavant', ar: 'إخفاء النون عند القاف بغنّة مفخّمة' },
      surahRef: { fr: 'Ar-Rum 30:4', ar: 'سورة الروم (٣٠: ٤)' },
    }),
    meem: meemIzharBase('ق (Qaf)', 'القاف (ق)', {
      arabic: 'لَهُمْ قُلُوبٌ',
      transliteration: 'lahum qulûbun',
      translation: { fr: 'ils ont des cœurs', ar: 'إظهار الميم عند القاف' },
      surahRef: { fr: 'Al-A‘raf 7:179', ar: 'سورة الأعراف (٧: ١٧٩)' },
    }),
  },
  {
    id: 'kaf',
    char: 'ك',
    displayChar: 'ك',
    nameFr: 'Kaf',
    nameAr: 'كاف',
    makhrajShort: { fr: 'Fond de la langue', ar: 'أقصى اللسان' },
    noon: noonIkhfaBase('ك (Kaf)', 'الكاف (ك)', false, {
      arabic: 'مِن كُلِّ أَمْرٍ',
      transliteration: 'min kulli amrin',
      translation: { fr: 'pour tout ordre', ar: 'إخفاء النون عند الكاف' },
      surahRef: { fr: 'Al-Qadr 97:4', ar: 'سورة القدر (٩٧: ٤)' },
    }),
    meem: meemIzharBase('ك (Kaf)', 'الكاف (ك)', {
      arabic: 'أَمْ كُنتُمْ',
      transliteration: 'am kuntum',
      translation: { fr: 'ou bien étiez-vous', ar: 'إظهار الميم عند الكاف' },
      surahRef: { fr: 'Al-Baqarah 2:133', ar: 'سورة البقرة (٢: ١٣٣)' },
    }),
  },
  {
    id: 'lam',
    char: 'ل',
    displayChar: 'ل',
    nameFr: 'Lam',
    nameAr: 'لام',
    makhrajShort: { fr: 'Bords avant de la langue', ar: 'أدنى حافتي اللسان إلى منتهاها' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham sans ghunna', ar: 'الإدغام بغير غنّة' },
      arabicName: 'الإدغام بغير غنّة',
      hasGhunna: false,
      ghunnaLabel: { fr: 'Sans ghunna', ar: 'بغير غنّة' },
      explanation: {
        fr: 'La lettre ل (Lam) appartient aux lettres d’Al-Idgham (يَرْمَلُون), dans le sous-groupe sans ghunna (ل et ر). Le Noon fusionne intégralement dans le Lam.',
        ar: 'اللام (ل) من حروف « يَرْمَلُون »، وتختص مع الراء بالإدغام الكامل بغير غنّة؛ فتدخل النون بالكامل في اللام المشدّدة.',
      },
      articulationTip: {
        fr: 'Passez directement de la voyelle précédente au ل doublé sans aucune résonance nasale.',
        ar: 'انتقل مباشرةً من الحركة السابقة إلى لام مشدّدة صافية دون إشراك الخيشوم.',
      },
      example: {
        arabic: 'مِن لَّدُنْهُ',
        transliteration: 'mil-ladunhu',
        translation: { fr: 'de Sa part', ar: 'إدغام كامل بغير غنّة في اللام' },
        surahRef: { fr: 'Al-Kahf 18:2', ar: 'سورة الكهف (١٨: ٢)' },
      },
    },
    meem: meemIzharBase('ل (Lam)', 'اللام (ل)', {
      arabic: 'أَمْ لَمْ',
      transliteration: 'am lam',
      translation: { fr: 'ou ne pas', ar: 'إظهار الميم عند اللام' },
      surahRef: { fr: 'Al-Baqarah 2:6', ar: 'سورة البقرة (٢: ٦)' },
    }),
  },
  {
    id: 'mim',
    char: 'م',
    displayChar: 'م',
    nameFr: 'Mim',
    nameAr: 'ميم',
    makhrajShort: { fr: 'Les deux lèvres', ar: 'الشفتان' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham avec ghunna', ar: 'الإدغام بغنّة (كامل)' },
      arabicName: 'الإدغام بغنّة',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'La lettre م (Mim) appartient au groupe يَنْمُو (ي ن م و) de l’Idgham avec ghunna. Le Noon fusionne complètement dans le Mim avec une nasalisation de 2 temps.',
        ar: 'الميم (م) من حروف « يَنْمُو »؛ فتُدغم النون الساكنة أو التنوين فيها إدغاماً كاملاً بغنّة أكمل ما تكون بمقدار حركتين.',
      },
      articulationTip: {
        fr: 'Fermez les lèvres sur un مّ doublé et maintenez la résonance nasale pendant 2 temps complets.',
        ar: 'أطبق الشفتين على ميم مشدّدة (مّ) مع إشباع الغنّة من الخيشوم بمقدار حركتين.',
      },
      example: {
        arabic: 'مِن مَّسَدٍ',
        transliteration: 'mim-masadin',
        translation: { fr: 'de fibres de palmier', ar: 'إدغام كامل بغنّة في الميم' },
        surahRef: { fr: 'Al-Masad 111:5', ar: 'سورة المسد (١١١: ٥)' },
      },
    },
    meem: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham Ash-Shafawi', ar: 'الإدغام الشفوي' },
      arabicName: 'الإدغام الشفوي',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'Lorsqu’un Meem Sakinah (مْ) rencontre un autre م (Mim), les deux lettres fusionnent en un seul Mim avec shaddah (مّ) accompagné d’une ghunna de 2 temps.',
        ar: 'عند التقاء الميم الساكنة بميم متحرّكة تليها، تُدغم الأولى في الثانية إدغام مثلين صغير لتصيرا ميماً مشدّدة بغنّة حركتين.',
      },
      articulationTip: {
        fr: 'Gardez les lèvres fermées sur un seul مّ appuyé en tenant le bourdonnement nasal pendant 2 temps.',
        ar: 'أبقِ الشفتين مطبقتين على ميم مشدّدة واحدة مع إشباع الغنّة في الخيشوم حركتين.',
      },
      example: {
        arabic: 'لَهُم مَّغْفِرَةٌ',
        transliteration: 'lahum-maghfiratun',
        translation: { fr: 'ils auront un pardon', ar: 'إدغام شفوي بغنّة' },
        surahRef: { fr: 'Al-Ma’idah 5:9', ar: 'سورة المائدة (٥: ٩)' },
      },
    },
  },
  {
    id: 'noon',
    char: 'ن',
    displayChar: 'ن',
    nameFr: 'Noon',
    nameAr: 'نون',
    makhrajShort: { fr: 'Pointe de la langue / nez', ar: 'طرف اللسان والخيشوم' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham avec ghunna', ar: 'الإدغام بغنّة (كامل)' },
      arabicName: 'الإدغام بغنّة',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'La lettre ن (Noon) appartient au groupe يَنْمُو (ي ن م و) de l’Idgham avec ghunna. Les deux Noon fusionnent en un نّ doublé avec 2 temps de nasalisation.',
        ar: 'النون (ن) من حروف « يَنْمُو »؛ فتُدغم النون الساكنة أو التنوين في النون المتحرّكة إدغاماً كاملاً بغنّة حركتين.',
      },
      articulationTip: {
        fr: 'Prononcez un seul نّ appuyé tout en laissant résonner la ghunna dans la cavité nasale pendant 2 temps.',
        ar: 'انطق نوناً واحدة مشدّدة (نّ) مع إشباع الغنّة بمقدار حركتين كاملتين.',
      },
      example: {
        arabic: 'مِن نِّعْمَةٍ',
        transliteration: 'min-ni‘matin',
        translation: { fr: 'de bienfait', ar: 'إدغام كامل بغنّة في النون' },
        surahRef: { fr: 'An-Nahl 16:53', ar: 'سورة النحل (١٦: ٥٣)' },
      },
    },
    meem: meemIzharBase('ن (Noon)', 'النون (ن)', {
      arabic: 'أَلَمْ نَشْرَحْ',
      transliteration: 'alam nashrah',
      translation: {
        fr: 'n’avons-Nous pas ouvert [ta poitrine]',
        ar: 'إظهار الميم عند النون',
      },
      surahRef: { fr: 'Ash-Sharh 94:1', ar: 'سورة الشرح (٩٤: ١)' },
    }),
  },
  {
    id: 'ha_deep',
    char: 'هـ',
    displayChar: 'هـ',
    nameFr: 'Ha (profond)',
    nameAr: 'هاء',
    makhrajShort: { fr: 'Fond de la gorge', ar: 'أقصى الحلق' },
    noon: noonIzharBase('هـ (Ha)', 'الهاء (هـ)', 'fond de la gorge', 'أقصى الحلق', {
      arabic: 'مِنْ هَادٍ',
      transliteration: 'min hâdin',
      translation: { fr: 'aucun guide', ar: 'إظهار النون عند الهاء' },
      surahRef: { fr: 'Ar-Ra‘d 13:33', ar: 'سورة الرعد (١٣: ٣٣)' },
    }),
    meem: meemIzharBase('هـ (Ha)', 'الهاء (هـ)', {
      arabic: 'أَمْهِلْهُمْ',
      transliteration: 'amhilhum',
      translation: { fr: 'accorde-leur un répit', ar: 'إظهار الميم عند الهاء' },
      surahRef: { fr: 'At-Tariq 86:17', ar: 'سورة الطارق (٨٦: ١٧)' },
    }),
  },
  {
    id: 'waw',
    char: 'و',
    displayChar: 'و',
    nameFr: 'Waw',
    nameAr: 'واو',
    makhrajShort: { fr: 'Les deux lèvres', ar: 'الشفتان' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham avec ghunna', ar: 'الإدغام بغنّة (ناقص)' },
      arabicName: 'الإدغام بغنّة',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'Entre deux mots, la lettre و (Waw) déclenche un Idgham avec ghunna (groupe يَنْمُو) : le Noon fusionne dans le و avec 2 temps de nasalisation.',
        ar: 'إذا التقت النون الساكنة أو التنوين بالواو في كلمتين، يكون الحكم إدغاماً ناقصاً بغنّة بمقدار حركتين (من حروف « يَنْمُو »).',
      },
      articulationTip: {
        fr: 'Arrondissez les lèvres pour le و tout en laissant passer une résonance nasale de 2 temps (fusion incomplète / Naqis).',
        ar: 'ضمّ الشفتين للواو مع مصاحبة صوت الغنّة من الخيشوم بمقدار حركتين (إدغام ناقص).',
      },
      example: {
        arabic: 'مِن وَالٍ',
        transliteration: 'miw-wâlin',
        translation: { fr: 'aucun protecteur', ar: 'إدغام ناقص بغنّة في الواو' },
        surahRef: { fr: 'Ar-Ra‘d 13:11', ar: 'سورة الرعد (١٣: ١١)' },
      },
      specialNote: {
        kind: 'exception',
        title: {
          fr: 'Exception dans un même mot : Al-Izhar Mutlaq',
          ar: 'استثناء الكلمة الواحدة : الإظهار المطلق',
        },
        body: {
          fr: 'Si نْ et و se suivent dans le même mot (قِنْوَانٌ, صِنْوَانٌ), on applique Al-Izhar Mutlaq : prononciation claire et sans ghunna.',
          ar: 'إذا التقت النون الساكنة بالواو في كلمة واحدة (قِنْوَانٌ، صِنْوَانٌ) يمتنع الإدغام ويُطبّق الإظهار المطلق بغير غنّة.',
        },
      },
    },
    meem: meemIzharBase(
      'و (Waw)',
      'الواو (و)',
      {
        arabic: 'عَلَيْهِمْ وَلَا',
        transliteration: '‘alayhim wa lâ',
        translation: { fr: 'sur eux, ni', ar: 'إظهار شفوي مع الحذر عند الواو' },
        surahRef: { fr: 'Al-Fatihah 1:7', ar: 'سورة الفاتحة (١: ٧)' },
      },
      true
    ),
  },
  {
    id: 'ya',
    char: 'ي',
    displayChar: 'ي',
    nameFr: 'Ya',
    nameAr: 'ياء',
    makhrajShort: { fr: 'Milieu de la langue', ar: 'وسط اللسان' },
    noon: {
      family: 'idgham',
      ruleName: { fr: 'Al-Idgham avec ghunna', ar: 'الإدغام بغنّة (ناقص)' },
      arabicName: 'الإدغام بغنّة',
      hasGhunna: true,
      ghunnaLabel: { fr: 'Ghunna de 2 temps', ar: 'غنّة بمقدار حركتين' },
      explanation: {
        fr: 'Entre deux mots, la lettre ي (Ya) déclenche un Idgham avec ghunna (groupe يَنْمُو) : le Noon fusionne dans le ي avec 2 temps de nasalisation.',
        ar: 'إذا التقت النون الساكنة أو التنوين بالياء في كلمتين، يكون الحكم إدغاماً ناقصاً بغنّة بمقدار حركتين (من حروف « يَنْمُو »).',
      },
      articulationTip: {
        fr: 'Élevez le milieu de la langue vers le ي tout en maintenant la ghunna nasale pendant 2 temps.',
        ar: 'ارفع وسط اللسان نحو مخرج الياء مع جريان الغنّة من الخيشوم بمقدار حركتين.',
      },
      example: {
        arabic: 'فَمَن يَعْمَلْ',
        transliteration: 'faman ya‘mal',
        translation: { fr: 'quiconque fait', ar: 'إدغام ناقص بغنّة في الياء' },
        surahRef: { fr: 'Az-Zalzalah 99:7', ar: 'سورة الزلزلة (٩٩: ٧)' },
      },
      specialNote: {
        kind: 'exception',
        title: {
          fr: 'Exception dans un même mot : Al-Izhar Mutlaq',
          ar: 'استثناء الكلمة الواحدة : الإظهار المطلق',
        },
        body: {
          fr: 'Si نْ et ي se suivent dans un seul et même mot (الدُّنْيَا, بُنْيَانٌ), il n’y a pas de fusion : on applique Al-Izhar Mutlaq (clair, sans ghunna).',
          ar: 'إذا التقت النون الساكنة بالياء في كلمة واحدة (الدُّنْيَا، بُنْيَانٌ) يمتنع الإدغام وجوباً ويُطبّق الإظهار المطلق بغير غنّة.',
        },
      },
    },
    meem: meemIzharBase('ي (Ya)', 'الياء (ي)', {
      arabic: 'لَمْ يَلِدْ',
      transliteration: 'lam yalid',
      translation: { fr: 'Il n’a pas engendré', ar: 'إظهار الميم عند الياء' },
      surahRef: { fr: 'Al-Ikhlas 112:3', ar: 'سورة الإخلاص (١١٢: ٣)' },
    }),
  },
];
