import { PageHeader } from '~/components/ui/PageHeader'
import { localizePath, type Lang } from '~/lib/i18n'

export const guideMeta = {
  en: {
    title: 'Pa-Auk Meditation in Medan',
    description:
      'Where to start with Pa-Auk meditation in Medan. Explore the seven purifications, 40 samatha subjects and 16 insight knowledges, or find a group session.',
  },
  id: {
    title: 'Meditasi Pa-Auk di Medan',
    description:
      'Panduan meditasi Buddhis di Medan untuk pemula. Pelajari tujuh pemurnian, 40 objek samatha dan 16 pengetahuan vipassanā, serta lihat jadwal meditasi.',
  },
}
const chart = 'https://drive.google.com/file/d/1uJ3vkrbshrMNroAReK_gV_SNSkQ7rD6R/view'

export function MeditationGuide({ lang }: { lang: Lang }) {
  const t = (en: string, id: string) => (lang === 'id' ? id : en)
  const path = (slug: string) => localizePath('/' + slug + '/', lang)
  const track = (event: string) => () => {
    const analytics = window as Window & { gtag?: (type: string, name: string, data: { language: Lang }) => void }
    analytics.gtag?.('event', event, { language: lang })
  }
  const sections = [
    ['start', t('Where to begin', 'Mulai berlatih')],
    ['training', t('Three trainings', 'Tiga latihan')],
    ['purification', t('Seven purifications', 'Tujuh pemurnian')],
    ['samatha', t('40 subjects of samatha', '40 objek samatha')],
    ['vipassana', t('16 insight knowledges', '16 pengetahuan vipassanā')],
    ['faq', t('Common questions', 'Tanya jawab')],
    ['medan', t('Meditation in Medan', 'Meditasi di Medan')],
    ['sources', t('Sources and books', 'Sumber dan buku')],
  ] as const
  const stages = [
    [
      'Sīla-visuddhi',
      t('Conduct', 'Perilaku'),
      t(
        'Keeping the precepts gives the mind fewer reasons for remorse. For a lay practitioner this begins with choices in daily life, including what we say when someone upsets us.',
        'Menjaga sila mengurangi sebab timbulnya penyesalan. Bagi umat awam, latihan ini dimulai dari pilihan sehari-hari, termasuk cara berbicara saat tersinggung.',
      ),
    ],
    [
      'Citta-visuddhi',
      t('Mind', 'Batin'),
      t(
        'As hindrances such as restlessness subside, attention steadies. The chart includes access concentration and the eight attainments. Ask a teacher which approach suits your practice.',
        'Ketika rintangan seperti kegelisahan mereda, perhatian menjadi mantap. Bagan mencakup konsentrasi akses dan delapan pencapaian. Diskusikan pendekatan yang sesuai dengan guru.',
      ),
    ],
    [
      'Diṭṭhi-visuddhi',
      t('View', 'Pandangan'),
      t(
        'Distinguish material phenomena (rūpa) from mental phenomena (nāma). For example, the hardness of a surface and the knowing of that hardness are different.',
        'Bedakan gejala jasmani (rūpa) dan batin (nāma). Sebagai contoh, kerasnya permukaan benda berbeda dari kesadaran yang mengetahui sifat keras itu.',
      ),
    ],
    [
      'Kaṅkhāvitaraṇa-visuddhi',
      t('Overcoming doubt', 'Mengatasi keraguan'),
      t(
        'How do these phenomena arise? The chart turns to dependent origination (paṭiccasamuppāda) to examine the conditions on which mind and matter depend.',
        'Bagaimana gejala itu timbul? Pada tahap ini, meditator menyelidiki kondisi yang mendasari timbulnya batin dan jasmani melalui hukum sebab-musabab yang saling bergantungan (paṭiccasamuppāda).',
      ),
    ],
    [
      'Maggāmaggañāṇadassana-visuddhi',
      t('Recognising the path and what is not the path', 'Membedakan jalan dan bukan jalan'),
      t(
        'When insight into arising and passing is still young, even joy or clarity can become an object of attachment. The meditator learns to recognise that attachment and continue investigating.',
        'Pada awal pengamatan timbul dan lenyapnya fenomena, kegembiraan atau kejernihan pun dapat menjadi objek kemelekatan. Meditator belajar mengenali kemelekatan itu dan melanjutkan pengamatan.',
      ),
    ],
    [
      'Paṭipadāñāṇadassana-visuddhi',
      t('Knowledge and vision of the way', 'Pengetahuan dan penglihatan tentang jalan latihan'),
      t(
        'Observation of arising and passing matures. The chart traces the development of insight through dissolution and equanimity towards formations, up to conformity knowledge.',
        'Pengamatan atas timbul dan lenyapnya fenomena semakin matang. Bagan menunjukkan perkembangan pandangan terang melalui pengetahuan tentang kelenyapan dan keseimbangan batin terhadap bentukan hingga pengetahuan penyesuaian.',
      ),
    ],
    [
      'Ñāṇadassana-visuddhi',
      t('Knowledge and vision', 'Pengetahuan dan penglihatan'),
      t(
        'The seventh purification refers to the knowledge of the four noble paths. The chart also distinguishes each path from its fruit and the subsequent review.',
        'Pemurnian ketujuh merujuk pada pengetahuan tentang empat jalan mulia. Bagan juga membedakan masing-masing jalan dari buahnya dan peninjauan kembali sesudahnya.',
      ),
    ],
  ]
  const objects = [
    [
      t('10 recollections', '10 perenungan'),
      t(
        'The Buddha, Dhamma, Saṅgha, virtue, generosity, deities, death, the body, breathing and peace. Mindfulness of breathing belongs here.',
        'Buddha, Dhamma, Saṅgha, moralitas, kemurahan hati, para dewa, kematian, tubuh, napas, dan kedamaian. Perhatian pada napas termasuk dalam kelompok ini.',
      ),
    ],
    [
      t('10 kasiṇas', '10 kasiṇa'),
      t(
        'Earth, water, fire, wind, blue, yellow, red, white, light and limited space. A single quality, such as the colour white, becomes the focus.',
        'Tanah, air, api, angin, biru, kuning, merah, putih, cahaya, dan ruang terbatas. Perhatian terpusat pada satu sifat, misalnya warna putih.',
      ),
    ],
    [
      t('10 contemplations of unattractiveness (asubha)', '10 objek ketidakindahan (asubha)'),
      t(
        'A body that is bloated, discoloured, festering, cut apart, gnawed, scattered, hacked and scattered, bleeding, worm-infested or reduced to a skeleton. Seek guidance before taking up this practice.',
        'Jasad yang membengkak, berubah warna, bernanah, terpotong, digerogoti, tercerai-berai, tercincang dan berserakan, berlumuran darah, dipenuhi belatung, atau tinggal kerangka. Mintalah bimbingan sebelum melakukan latihan ini.',
      ),
    ],
    [
      t('4 divine abodes (brahmavihāra)', '4 kediaman luhur (brahmavihāra)'),
      t(
        'Loving-kindness (mettā), compassion (karuṇā), joy in others’ happiness (muditā) and equanimity (upekkhā).',
        'Cinta kasih (mettā), belas kasih (karuṇā), turut berbahagia (muditā), dan keseimbangan batin (upekkhā).',
      ),
    ],
    [
      t('4 immaterial bases', '4 landasan tanpa materi'),
      t(
        'Boundless space, boundless consciousness, nothingness, and neither perception nor non-perception. These are advanced subjects.',
        'Ruang tanpa batas, kesadaran tanpa batas, ketiadaan, serta bukan persepsi pun bukan tanpa persepsi. Keempatnya merupakan objek tingkat lanjut.',
      ),
    ],
    [
      t('1 perception of food', '1 persepsi tentang makanan'),
      t(
        'Contemplating the repulsive aspects of food (āhāre paṭikūlasaññā) to loosen attachment to taste.',
        'Merenungkan sisi menjijikkan dari makanan (āhāre paṭikūlasaññā) untuk mengurangi kemelekatan pada rasa.',
      ),
    ],
    [
      t('1 analysis of the elements', '1 analisis empat unsur'),
      t(
        'Earth, water, fire and wind are examined as bodily qualities such as hardness, cohesion, temperature and movement. Together they count as one subject.',
        'Tanah, air, api, dan angin diamati melalui sifat jasmani seperti kekerasan, kohesi, suhu, dan gerakan. Keempat unsur ini dihitung sebagai satu objek.',
      ),
    ],
  ]
  const insights = [
    [
      'Nāmarūpapariccheda',
      t('Distinguishing mental events from material qualities.', 'Membedakan peristiwa batin dari sifat jasmani.'),
    ],
    [
      'Paccayapariggaha',
      t('Discerning the conditions for their occurrence.', 'Memahami kondisi yang menyebabkan keduanya timbul.'),
    ],
    [
      'Sammasana',
      t(
        'Examining conditioned phenomena as impermanent, unsatisfactory and without a self.',
        'Menelaah fenomena berkondisi sebagai tidak kekal, tidak memuaskan, dan tanpa diri.',
      ),
    ],
    [
      'Udayabbaya',
      t(
        'Seeing arising and passing away. The chart shows early and mature phases of this same knowledge.',
        'Melihat timbul dan lenyapnya fenomena. Bagan membagi pengetahuan ini menjadi fase awal dan matang.',
      ),
    ],
    ['Bhaṅga', t('Dissolution becomes especially clear.', 'Kelenyapan tampak semakin jelas.')],
    [
      'Bhaya',
      t('Seeing what continually dissolves as fearful.', 'Melihat sifat menakutkan dari apa yang terus lenyap.'),
    ],
    [
      'Ādīnava',
      t(
        'Recognising the danger in relying on unstable conditions.',
        'Mengenali bahaya bergantung pada hal yang berubah.',
      ),
    ],
    ['Nibbidā', t('Disenchantment with conditioned phenomena.', 'Kejenuhan terhadap fenomena berkondisi.')],
    ['Muñcitukamyatā', t('The wish to be released from them.', 'Muncul keinginan untuk terbebas darinya.')],
    [
      'Paṭisaṅkhā',
      t(
        'Examining those phenomena again in light of the three characteristics.',
        'Menelaah kembali fenomena berdasarkan tiga corak umum.',
      ),
    ],
    ['Saṅkhārupekkhā', t('Observing formations with equanimity.', 'Mengamati bentukan dengan batin seimbang.')],
    [
      'Anuloma',
      t(
        'Conformity with the preceding insight and the knowledge to follow.',
        'Penyesuaian dengan pandangan terang sebelumnya dan pengetahuan berikutnya.',
      ),
    ],
    [
      'Gotrabhū',
      t(
        'Change of lineage takes Nibbāna as its object before the first path.',
        'Peralihan garis keturunan mengambil Nibbāna sebagai objek sebelum jalan pertama.',
      ),
    ],
    [
      'Magga',
      t(
        'Path knowledge abandons the defilements corresponding to that path.',
        'Pengetahuan jalan melenyapkan kekotoran batin sesuai dengan tingkat jalan tersebut.',
      ),
    ],
    [
      'Phala',
      t(
        'Fruition follows the path and also takes Nibbāna as its object.',
        'Buah mengikuti jalan dan juga mengambil Nibbāna sebagai objek.',
      ),
    ],
    ['Paccavekkhaṇa', t('Reviewing the path, fruition and Nibbāna.', 'Meninjau kembali jalan, buah, dan Nibbāna.')],
  ]
  const faq = [
    [
      t('Do I need to learn all 40 subjects?', 'Apakah saya harus menguasai 40 objek?'),
      t(
        'No. The list helps you understand the choices. Start with one suitable subject and discuss your experience with a teacher.',
        'Tidak. Daftar ini membantu Anda mengenal pilihan latihan. Mulailah dengan satu objek yang sesuai dan ceritakan pengalaman Anda kepada guru.',
      ),
    ],
    [
      t('What if I lose track of the breath?', 'Bagaimana jika perhatian teralih dari napas?'),
      t(
        'Notice that the mind has wandered. Let go of the thought and gently return to the next natural breath.',
        'Sadari bahwa pikiran telah mengembara. Lepaskan pikiran itu dan kembalikan perhatian dengan lembut pada napas berikutnya yang alami.',
      ),
    ],
    [
      t('What is jhāna?', 'Apa itu jhāna?'),
      t(
        'Jhāna is deep meditative absorption. The chart shows four levels with the breath. Feeling relaxed during a sitting alone does not establish that you have reached jhāna.',
        'Jhāna adalah penyerapan batin yang mendalam. Bagan menunjukkan empat tingkat jhāna dengan objek napas. Rasa rileks saat duduk saja belum menunjukkan bahwa seseorang telah mencapai jhāna.',
      ),
    ],
    [
      t('How does mettā differ from compassion?', 'Apa perbedaan mettā dan karuṇā?'),
      t(
        'Mettā wishes beings well. Karuṇā responds to their suffering with the wish that they be free from it.',
        'Mettā mengharapkan kebahagiaan makhluk lain. Karuṇā muncul saat melihat penderitaan mereka dan mengharapkan agar mereka terbebas darinya.',
      ),
    ],
    [
      t('What are the four foundations of mindfulness?', 'Apa saja empat landasan perhatian?'),
      t(
        'Body, feelings, mind and dhammas. For instance, knowing a breath as long concerns the body. Knowing an experience as pleasant, painful or neutral concerns feeling.',
        'Jasmani, perasaan, batin, dan dhamma. Mengetahui napas panjang berkaitan dengan jasmani. Mengetahui suatu pengalaman sebagai menyenangkan, menyakitkan, atau netral berkaitan dengan perasaan.',
      ),
    ],
    [
      t('How should I use the chart?', 'Bagaimana cara membaca bagan ini?'),
      t(
        'Find the subject you are learning, then look at its purpose. A single experience such as fear or joy cannot tell you which insight knowledge has arisen. Discuss it with your teacher.',
        'Cari objek yang sedang Anda pelajari, lalu perhatikan tujuan latihannya. Satu pengalaman seperti rasa takut atau gembira belum cukup untuk menentukan tahap pandangan terang. Bicarakan dengan guru Anda.',
      ),
    ],
    [
      t('Can beginners attend in Medan?', 'Bolehkah pemula ikut meditasi di Medan?'),
      t(
        'Yes. Both group sessions below welcome beginners. Check the program page for current times and contact details.',
        'Boleh. Kedua kegiatan di bawah ini terbuka bagi pemula. Lihat halaman program untuk jadwal terkini dan narahubung.',
      ),
    ],
  ]
  function rows(items: string[][]) {
    return items.map(([label, body]) => (
      <details key={label} className="border-b border-gold-400/50">
        <summary className="cursor-pointer py-4 font-semibold text-forest-700">{label}</summary>
        <p className="pb-5">{body}</p>
      </details>
    ))
  }
  const link = 'font-semibold text-brown-700 underline underline-offset-4'
  const program = (
    <a className={link} href={path('programs')} onClick={track('meditation_program_click')}>
      {t('See the meditation schedule in Medan', 'Lihat jadwal meditasi di Medan')}
    </a>
  )
  const content = [
    <>
      <p>
        {t(
          'At Na Uyana Aranya Indonesia in Medan we follow the Theravāda meditation system taught by Pa-Auk Sayadaw in Myanmar and practised at Nā Uyana Aranya in Sri Lanka. A first question to bring to a teacher is “What should I pay attention to when I sit?”',
          'Di Na Uyana Aranya Indonesia, Medan, kami mengikuti sistem meditasi Theravāda yang diajarkan oleh Pa-Auk Sayadaw di Myanmar dan dipraktikkan di Nā Uyana Aranya, Sri Lanka. Saat pertama kali bertemu guru, Anda bisa bertanya, “Ketika duduk bermeditasi, apa yang perlu saya perhatikan?”',
        )}
      </p>
      <h3>{t('Mindfulness of breathing (ānāpānasati)', 'Perhatian pada napas (ānāpānasati)')}</h3>
      <p>
        {t(
          'Sit comfortably with your back upright. Let the breath come and go on its own. Notice the touch of air near the nostrils or upper lip. Know when you breathe in and when you breathe out. When a breath is long or short, notice its length without trying to change it.',
          'Duduklah dengan nyaman dan punggung tegak. Biarkan napas mengalir secara alami. Perhatikan sentuhan udara di sekitar lubang hidung atau bibir atas. Sadari saat menarik dan mengembuskan napas. Ketika napas panjang atau pendek, ketahui panjang atau pendeknya tanpa berusaha mengubahnya.',
        )}
      </p>
      <p>
        {t(
          'A teacher may also suggest four-elements meditation. Here you learn to distinguish qualities in the body, such as warmth and pressure. If you are unsure which practice to choose, ask during a group session.',
          'Guru juga dapat menyarankan meditasi empat unsur. Dalam latihan ini Anda belajar membedakan sifat jasmani, misalnya panas dan tekanan. Jika ragu memilih latihan, tanyakan saat meditasi bersama.',
        )}
      </p>
      {program}
    </>,
    <>
      <p>
        {t(
          'Sīla is care in speech and action. For example, choosing to speak truthfully today removes one possible cause of worry when you sit down tonight. Lay practitioners can begin with the five precepts.',
          'Sīla berarti menjaga ucapan dan tindakan. Misalnya, dengan berkata jujur hari ini, Anda mengurangi satu sebab kegelisahan ketika duduk bermeditasi malam ini. Umat awam dapat memulai dengan lima sila.',
        )}
      </p>
      <p>
        {t(
          'Samādhi is collectedness. In samatha, you stay with a chosen subject until the mind settles. In vipassanā, you use that steadiness to investigate what arises and ceases. Paññā is the wisdom that understands impermanence, suffering and the absence of a permanent self.',
          'Samādhi adalah pemusatan batin. Dalam samatha, Anda menjaga perhatian pada satu objek hingga batin tenang. Dalam vipassanā, Anda menggunakan kemantapan itu untuk menyelidiki apa yang timbul dan lenyap. Paññā adalah kebijaksanaan yang memahami ketidakkekalan, penderitaan, dan ketiadaan diri yang kekal.',
        )}
      </p>
    </>,
    <>
      <p>
        {t(
          'In the Rathavinīta Sutta (MN 24), a king changes chariots along his journey. Each takes him part of the way. Similarly, each purification supports the next, with freedom from clinging as the aim. Open a stage to see how the Pa-Auk chart explains it.',
          'Dalam Rathavinīta Sutta (MN 24), seorang raja berganti kereta dalam perjalanan. Setiap kereta mengantarnya menempuh sebagian jarak. Demikian pula, setiap pemurnian mendukung tahap berikutnya dengan tujuan terbebas dari kemelekatan. Buka setiap tahap untuk membaca penjelasan berdasarkan bagan Pa-Auk.',
        )}
      </p>
      <ol className="ml-3 border-l border-gold-400">
        {stages.map(([pali, name, body], i) => (
          <li key={pali} className="relative pl-7">
            <span
              aria-hidden="true"
              className="absolute -left-4 top-4 grid size-8 place-items-center rounded-full bg-forest-700 text-sm text-white"
            >
              {i + 1}
            </span>
            <details className="border-b border-gold-400/50 py-4">
              <summary className="cursor-pointer font-semibold text-forest-700">
                {name}
                <span className="block text-sm font-normal text-brown-700" lang="pi">
                  {pali}
                </span>
              </summary>
              <p className="pt-3">{body}</p>
            </details>
          </li>
        ))}
      </ol>
      <a className={link} href={chart} onClick={track('meditation_pdf_click')}>
        {t('Open the original Pa-Auk chart (PDF)', 'Buka bagan asli Pa-Auk (PDF)')}
      </a>
    </>,
    <>
      <p>
        {t(
          'The Visuddhimagga groups forty subjects for developing calm. The Pa-Auk chart shows how different subjects support different levels of concentration. For example, four-elements meditation leads to access concentration, while mindfulness of breathing can lead to the first through fourth jhānas.',
          'Visuddhimagga mengelompokkan empat puluh objek untuk mengembangkan ketenangan. Bagan Pa-Auk menunjukkan kaitan antara objek dan tingkat konsentrasi. Misalnya, meditasi empat unsur mengarah pada konsentrasi akses, sedangkan perhatian pada napas dapat mengarah pada jhāna pertama hingga keempat.',
        )}
      </p>
      <div>{rows(objects)}</div>
      <h3>{t('Four protective meditations', 'Empat meditasi pelindung')}</h3>
      <p>
        {t(
          'The chart also groups practices by purpose. Mettā softens ill will, recollection of the Buddha strengthens confidence, recollection of death reminds us to practise while we can, and contemplation of unattractiveness counters sensual desire. These overlap with the forty subjects above.',
          'Bagan juga mengelompokkan latihan menurut tujuannya. Mettā meredakan niat buruk, perenungan tentang Buddha memperkuat keyakinan, perenungan tentang kematian mengingatkan kita untuk berlatih selagi ada kesempatan, dan perenungan ketidakindahan mengimbangi nafsu indrawi. Keempatnya sudah termasuk dalam daftar di atas.',
        )}
      </p>
    </>,
    <>
      <p>
        {t(
          'The numbers follow the Pa-Auk chart. The first two knowledges prepare the ground for insight. The chart labels 3–12 as insight meditation, then distinguishes the transition, path, fruit and review. Each Pāli name below is followed by ñāṇa, meaning knowledge, in its full form.',
          'Urutan ini mengikuti bagan Pa-Auk. Dua pengetahuan pertama menjadi dasar bagi pandangan terang. Bagan menandai nomor 3–12 sebagai latihan vipassanā, lalu membedakan peralihan, jalan, buah, dan peninjauan kembali. Dalam bentuk lengkapnya, setiap istilah Pāli berikut diakhiri dengan ñāṇa, yang berarti pengetahuan.',
        )}
      </p>
      <ol className="list-decimal space-y-3 pl-7 marker:text-brown-700">
        {insights.map(([name, body]) => (
          <li key={name}>
            <strong lang="pi">{name}</strong> · {body}
          </li>
        ))}
      </ol>
      <p>
        {t(
          'The chart places change of lineage between the sixth and seventh purifications and counts it in neither.',
          'Bagan menempatkan peralihan garis keturunan di antara pemurnian keenam dan ketujuh, di luar keduanya.',
        )}
      </p>
    </>,
    <div>{rows(faq)}</div>,
    <>
      <p>
        {t(
          'Join Meditation with Metta for guided loving-kindness practice, or Group Meditation – Rūpakammaṭṭhāna to study material phenomena. Both meet at Na Uyana Aranya Indonesia in Medan.',
          'Ikuti Meditasi dengan Metta untuk berlatih cinta kasih dengan panduan, atau Meditasi Bersama – Rūpakammaṭṭhāna untuk mempelajari fenomena jasmani. Keduanya berlangsung di Na Uyana Aranya Indonesia, Medan.',
        )}
      </p>
      <div className="flex flex-wrap gap-5">
        {program}
        <a className={link} href={path('contact')}>
          {t('Directions and contacts', 'Lokasi dan kontak')}
        </a>
      </div>
    </>,
    <>
      <p>
        {t(
          'The seven purifications appear in MN 24. The explanations here follow the Visuddhimagga (chapters III and XVIII–XXII) and the teaching chart of Pa-Auk Tawya Meditation Centre, edited by Pa-Auk Tawya Sayadaw in June 2011.',
          'Tujuh pemurnian terdapat dalam MN 24. Penjelasan di sini mengikuti Visuddhimagga (bab III dan XVIII–XXII) serta bagan Pa-Auk Tawya Meditation Centre yang disunting oleh Pa-Auk Tawya Sayadaw pada Juni 2011.',
        )}
      </p>
      <ul className="space-y-3">
        {[
          ['Rathavinīta Sutta · MN 24', 'https://accesstoinsight.org/tipitaka/mn/mn.024.than.html'],
          ['Ānāpānasati Sutta · MN 118', 'https://accesstoinsight.org/tipitaka/mn/mn.118.than.html'],
          [
            'Pa-Auk Sayadaw · Knowing and Seeing (PDF)',
            'https://drive.google.com/file/d/1WOGZ53MXIc4gXWQV-SSeC_jqtDpHpwK2/view',
          ],
          [
            'Pa-Auk Sayadaw · Mindfulness of Breathing (PDF)',
            'https://drive.google.com/file/d/1sGg6WV1trnCz6yIj6PQmpxoCZ2bvu0ja/view',
          ],
          ['Nā Uyana · Meditation Techniques', 'https://nauyana.org/meditation-techniques-english/'],
          [t('Our teachers', 'Guru kami'), path('teachers')],
          [t('Dhamma books', 'Buku Dhamma'), path('books')],
        ].map(([label, url]) => (
          <li key={url}>
            <a
              className={link}
              href={url}
              onClick={url?.includes('drive.google') ? track('meditation_pdf_click') : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>,
  ]
  return (
    <>
      <PageHeader
        title={guideMeta[lang].title}
        intro={t(
          'How do you begin with a single breath? Explore how calm (samatha) supports insight (vipassanā) and find a group to practise with in Medan.',
          'Bagaimana memulai latihan dari satu tarikan napas? Pelajari bagaimana ketenangan (samatha) mendukung pandangan terang (vipassanā) dan temukan kegiatan meditasi bersama di Medan.',
        )}
      />
      <div className="mx-auto grid max-w-site items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav
          className="border-t-2 border-brown-700 pt-4 lg:sticky lg:top-28"
          aria-label={t('On this page', 'Daftar isi')}
        >
          <strong className="text-brown-700">{t('On this page', 'Daftar isi')}</strong>
          <ol className="mt-3 grid sm:grid-cols-2 lg:block">
            {sections.map(([id, label], i) => (
              <li key={id}>
                <a className="flex gap-3 py-2 text-base hover:underline" href={'#' + id}>
                  <span className="text-brown-700">0{i + 1}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="min-w-0 max-w-3xl space-y-12 leading-relaxed [overflow-wrap:anywhere]">
          {sections.map(([id, label], i) => (
            <section key={id} id={id} className="scroll-mt-32 space-y-5">
              <h2>{label}</h2>
              {content[i]}
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
