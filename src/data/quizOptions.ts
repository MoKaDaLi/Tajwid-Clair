import { LocalizedText, QuizChoiceOption, QuizStepGroupId } from '../types/tajwid';

export const QUIZ_STEP_PROMPTS: Record<QuizStepGroupId, LocalizedText> = {
  m1_rules: {
    fr: 'A. Quelle est la règle de Tajwid appliquée ?',
    ar: 'أولاً : ما اسم الحكم التجويدي المطبّق ؟',
  },
  m1_ghunna_rank: {
    fr: 'A. Quel est le degré de complétude de la ghunna ?',
    ar: 'أولاً : ما مرتبة كمال الغنّة في هذا المثال ؟',
  },
  m1_ghunna_bool: {
    fr: 'B. Y a-t-il une ghunna prolongée de 2 temps ?',
    ar: 'ثانياً : هل توجد غنّة مطوّلة بمقدار حركتين ؟',
  },
  m2_letters: {
    fr: 'A. Quelle est la lettre de Qalqalah concernée ?',
    ar: 'أولاً : ما حرف القلقلة المقصود في هذا المثال ؟',
  },
  m2_degree: {
    fr: 'B. Quel est le degré de Qalqalah appliqué ?',
    ar: 'ثانياً : ما مرتبة القلقلة المطبّقة هنا ؟',
  },
  m3_types: {
    fr: 'A. Quel est le type de Madd appliqué ?',
    ar: 'أولاً : ما نوع المدّ المطبّق في هذا المثال ؟',
  },
  m3_duration: {
    fr: 'B. Quelle est sa durée exacte en temps (Hafs) ?',
    ar: 'ثانياً : ما مقدار مدّه بالحركات (برواية حفص) ؟',
  },
  m4_target: {
    fr: 'A. Quelle catégorie de règle est testée ?',
    ar: 'أولاً : أيّ باب تجويدي يُطبّق في هذا المثال ؟',
  },
  m4_effect: {
    fr: 'B. Quelle est la prononciation exacte à appliquer ?',
    ar: 'ثانياً : ما الحكم الصوتي الواجب تطبيقه ؟',
  },
};

export const QUIZ_OPTION_GROUPS: Record<QuizStepGroupId, QuizChoiceOption[]> = {
  m1_rules: [
    {
      id: 'noon_izhar',
      label: { fr: 'Al-Izhar', ar: 'الإظهار الحلقي' },
      arabicSub: 'الإظهار الحلقي',
      group: 'noon',
    },
    {
      id: 'noon_idgham',
      label: { fr: 'Al-Idgham', ar: 'الإدغام' },
      arabicSub: 'الإدغام',
      group: 'noon',
    },
    {
      id: 'noon_ikhfa',
      label: { fr: 'Al-Ikhfa', ar: 'الإخفاء الحقيقي' },
      arabicSub: 'الإخفاء الحقيقي',
      group: 'noon',
    },
    {
      id: 'noon_iqlab',
      label: { fr: 'Al-Iqlab', ar: 'الإقلاب' },
      arabicSub: 'الإقلاب',
      group: 'noon',
    },
    {
      id: 'noon_izhar_mutlaq',
      label: { fr: 'Al-Izhar Mutlaq', ar: 'الإظهار المطلق' },
      arabicSub: 'الإظهار المطلق',
      group: 'noon',
    },
    {
      id: 'meem_izhar_shafawi',
      label: { fr: 'Al-Izhar Ash-Shafawi', ar: 'الإظهار الشفوي' },
      arabicSub: 'الإظهار الشفوي',
      group: 'meem',
    },
    {
      id: 'meem_idgham_shafawi',
      label: { fr: 'Al-Idgham Ash-Shafawi', ar: 'الإدغام الشفوي' },
      arabicSub: 'الإدغام الشفوي',
      group: 'meem',
    },
    {
      id: 'meem_ikhfa_shafawi',
      label: { fr: 'Al-Ikhfa Ash-Shafawi', ar: 'الإخفاء الشفوي' },
      arabicSub: 'الإخفاء الشفوي',
      group: 'meem',
    },
  ],
  m1_ghunna_rank: [
    {
      id: 'rank_akmal',
      label: { fr: '1. Akmal mâ takûn (La plus complète)', ar: '١. أكمل ما تكون' },
      arabicSub: 'أكمل ما تكون',
    },
    {
      id: 'rank_kamil',
      label: { fr: '2. Kâmilah (Complète)', ar: '٢. كاملة' },
      arabicSub: 'كاملة',
    },
    {
      id: 'rank_naqis',
      label: { fr: '3. Nâqisah (Incomplète)', ar: '٣. ناقصة' },
      arabicSub: 'ناقصة',
    },
    {
      id: 'rank_anqas',
      label: { fr: '4. Anqas mâ takûn (La moins complète)', ar: '٤. أنقص ما تكون' },
      arabicSub: 'أنقص ما تكون',
    },
  ],
  m1_ghunna_bool: [
    {
      id: 'ghunna_yes',
      label: { fr: 'Oui — Ghunna (2 temps)', ar: 'نعم — غنّة بمقدار حركتين' },
    },
    {
      id: 'ghunna_no',
      label: { fr: 'Non — Sans ghunna prolongée', ar: 'لا — بغير غنّة مطوّلة' },
    },
  ],
  m2_letters: [
    { id: 'q_qaf', label: { fr: 'Qaf (ق)', ar: 'ق (القاف)' }, isArabicLetter: true },
    { id: 'q_ta', label: { fr: 'Ta (ط)', ar: 'ط (الطاء)' }, isArabicLetter: true },
    { id: 'q_ba', label: { fr: 'Ba (ب)', ar: 'ب (الباء)' }, isArabicLetter: true },
    { id: 'q_jim', label: { fr: 'Jim (ج)', ar: 'ج (الجيم)' }, isArabicLetter: true },
    { id: 'q_dal', label: { fr: 'Dal (د)', ar: 'د (الدال)' }, isArabicLetter: true },
  ],
  m2_degree: [
    {
      id: 'q_sughra',
      label: {
        fr: 'Qalqalah Sughra (milieu de mot / liaison)',
        ar: 'قلقلة صغرى (وسط الكلمة أو عند الوصل)',
      },
      arabicSub: 'صغرى',
    },
    {
      id: 'q_kubra',
      label: {
        fr: 'Qalqalah Kubra (arrêt sans shaddah)',
        ar: 'قلقلة كبرى (عند الوقف على غير المشدّد)',
      },
      arabicSub: 'كبرى',
    },
    {
      id: 'q_akbar',
      label: {
        fr: 'Qalqalah Akbar (arrêt avec shaddah)',
        ar: 'قلقلة أكبر (عند الوقف على المشدّد)',
      },
      arabicSub: 'أكبر',
    },
  ],
  m3_types: [
    {
      id: 'madd_tabii',
      label: { fr: 'Madd Tabi‘i (naturel)', ar: 'مدّ طبيعي (أصلي)' },
      arabicSub: 'طبيعي',
    },
    {
      id: 'madd_iwad',
      label: { fr: 'Madd Al-‘Iwad (compensation)', ar: 'مدّ العِوَض' },
      arabicSub: 'عِوَض',
    },
    {
      id: 'madd_silah_sughra',
      label: { fr: 'Madd Silah Sughra (liaison mineure)', ar: 'مدّ الصلة الصغرى' },
      arabicSub: 'صلة صغرى',
    },
    {
      id: 'madd_silah_kubra',
      label: { fr: 'Madd Silah Kubra (liaison majeure)', ar: 'مدّ الصلة الكبرى' },
      arabicSub: 'صلة كبرى',
    },
    {
      id: 'madd_muttasil',
      label: { fr: 'Madd Wajib Muttasil (lié)', ar: 'مدّ واجب متّصل' },
      arabicSub: 'متّصل',
    },
    {
      id: 'madd_munfasil',
      label: { fr: 'Madd Ja’iz Munfasil (séparé)', ar: 'مدّ جائز منفصل' },
      arabicSub: 'منفصل',
    },
    {
      id: 'madd_arid',
      label: { fr: 'Madd ‘Arid lis-Sukun (arrêt)', ar: 'مدّ عارض للسكون' },
      arabicSub: 'عارض للسكون',
    },
    {
      id: 'madd_lazim_kalimi',
      label: { fr: 'Madd Lazim Kalimi (dans un mot)', ar: 'مدّ لازم كلمي' },
      arabicSub: 'لازم كلمي',
    },
    {
      id: 'madd_lazim_harfi',
      label: { fr: 'Madd Lazim Harfi (lettres isolées)', ar: 'مدّ لازم حرفي' },
      arabicSub: 'لازم حرفي',
    },
  ],
  m3_duration: [
    { id: 'dur_2', label: { fr: '2 temps', ar: 'حركتان (٢)' } },
    { id: 'dur_4_5', label: { fr: '4 ou 5 temps', ar: '٤ أو ٥ حركات' } },
    { id: 'dur_2_4_6', label: { fr: '2, 4 ou 6 temps', ar: '٢ أو ٤ أو ٦ حركات' } },
    { id: 'dur_6', label: { fr: '6 temps obligatoires', ar: '٦ حركات لزوماً' } },
  ],
  m4_target: [
    {
      id: 'm4_al',
      label: { fr: 'Lam de l’article défini (ال)', ar: 'لام التعريف الساكنة (ال)' },
      arabicSub: 'ال',
    },
    {
      id: 'm4_allah',
      label: { fr: 'Lam du Nom d’Allah (اللَّه)', ar: 'لام لفظ الجلالة (الله)' },
      arabicSub: 'اللَّه',
    },
    {
      id: 'm4_ra',
      label: { fr: 'Lettre Ra (ر)', ar: 'حرف الراء (ر)' },
      arabicSub: 'ر',
    },
  ],
  m4_effect: [
    {
      id: 'eff_qamariyyah',
      label: { fr: 'Al-Qamariyyah (Izhar · clair)', ar: 'لام قمرية (إظهار)' },
      arabicSub: 'قمرية',
    },
    {
      id: 'eff_shamsiyyah',
      label: { fr: 'Ash-Shamsiyyah (Idgham · fusionné)', ar: 'لام شمسية (إدغام)' },
      arabicSub: 'شمسية',
    },
    {
      id: 'eff_tafkhim',
      label: { fr: 'Tafkhim (Emphatique · plein)', ar: 'تفخيم' },
      arabicSub: 'تفخيم',
    },
    {
      id: 'eff_tarqiq',
      label: { fr: 'Tarqiq (Fin · léger)', ar: 'ترقيق' },
      arabicSub: 'ترقيق',
    },
  ],
};

export function findQuizOptionLabel(
  groupId: QuizStepGroupId,
  optionId: string
): LocalizedText {
  const found = QUIZ_OPTION_GROUPS[groupId].find((o) => o.id === optionId);
  return found ? found.label : { fr: optionId, ar: optionId };
}
