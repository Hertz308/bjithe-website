import { t, type Dictionary } from 'intlayer';

const exhibitionContent = {
  key: 'exhibition',
  content: {
    brand: {
      title: t({
        zh: '2026 北京国际传统医药展览会',
        en: '2026 Beijing International Traditional Healthcare Exhibition',
        fr: 'Exposition internationale de la médecine traditionnelle de Pékin 2026',
        es: 'Exposición Internacional de Medicina Tradicional de Pekín 2026',
        de: 'Peking Internationale Ausstellung für Traditionelle Medizin 2026',
        it: 'Esposizione Internazionale di Medicina Tradizionale di Pechino 2026'
      }),
      short: t({
        zh: '北京传统医药展',
        en: 'Beijing Traditional Healthcare',
        fr: 'Expo Médecine Trad Pékin',
        es: 'Expo Med Trad Pekín',
        de: 'Messe Trad. Med. Peking',
        it: 'Expo Med Trad Pechino'
      }),
      tagline: t({
        zh: '2026 传统医药盛会',
        en: '2026 Traditional Healthcare Expo',
        fr: 'Expo Médecine Traditionnelle 2026',
        es: 'Expo de Medicina Tradicional 2026',
        de: 'Traditionelle-Medizin-Messe 2026',
        it: 'Expo Medicina Tradizionale 2026'
      })
    },
    nav: {
      home: t({
        zh: '首页',
        en: 'Home',
        fr: 'Accueil',
        es: 'Inicio',
        de: 'Start',
        it: 'Home'
      }),
      about: t({
        zh: '关于展会',
        en: 'About',
        fr: 'À Propos',
        es: 'Acerca de',
        de: 'Über Uns',
        it: 'Info'
      }),
      zones: t({
        zh: '展区规划',
        en: 'Zones',
        fr: 'Zones',
        es: 'Zonas',
        de: 'Bereiche',
        it: 'Zone'
      }),
      sponsorship: t({
        zh: '赞助合作',
        en: 'Sponsorship',
        fr: 'Partenariats',
        es: 'Patrocinios',
        de: 'Sponsoring',
        it: 'Sponsor'
      }),
      forums: t({
        zh: '同期活动',
        en: 'Forums',
        fr: 'Forums',
        es: 'Foros',
        de: 'Foren',
        it: 'Forum'
      }),
      partners: t({
        zh: '合作机构',
        en: 'Organizers',
        fr: 'Organisateurs',
        es: 'Organizadores',
        de: 'Organisatoren',
        it: 'Organizzatori'
      }),
      gallery: t({
        zh: '往届回顾',
        en: 'Highlights',
        fr: 'Galerie',
        es: 'Galería',
        de: 'Rückblick',
        it: 'Galleria'
      }),
      contact: t({
        zh: '联系我们',
        en: 'Contact',
        fr: 'Contact',
        es: 'Contacto',
        de: 'Kontakt',
        it: 'Contatti'
      })
    },
    hero: {
      coHost: t({
        zh: '2026年世界传统医药大会 同期同地举办',
        en: 'Co-located with the 2026 World Conference on Traditional Medicine',
        fr: 'Organisée conjointement avec la Conférence mondiale sur la médecine traditionnelle 2026',
        es: 'Organizada conjuntamente con la Conferencia Mundial de Medicina Tradicional 2026',
        de: 'Gemeinsam mit der Weltkonferenz für Traditionelle Medizin 2026 veranstaltet',
        it: 'Organizzata in concomitanza con la Conferenza Mondiale sulla Medicina Tradizionale 2026'
      }),
      title: t({
        zh: '2026 北京国际传统医药展览会',
        en: '2026 Beijing International Traditional Healthcare Exhibition',
        fr: '2026 Exposition internationale de la médecine traditionnelle de Pékin',
        es: '2026 Exposición Internacional de Medicina Tradicional de Pekín',
        de: '2026 Peking Internationale Ausstellung für Traditionelle Medizin',
        it: '2026 Esposizione Internazionale di Medicina Tradizionale di Pechino'
      }),
      date: t({
        zh: '2026年10月16-18日',
        en: 'October 16-18, 2026',
        fr: '16-18 octobre 2026',
        es: '16-18 de octubre de 2026',
        de: '16.-18. Oktober 2026',
        it: '16-18 ottobre 2026'
      }),
      venue: t({
        zh: '北京·国家会议中心二期',
        en: 'China National Convention Center II · Beijing',
        fr: 'Centre national des congrès de Chine II · Pékin',
        es: 'Centro Nacional de Convenciones de China II · Pekín',
        de: 'China National Convention Center II · Peking',
        it: 'Centro Congressi Nazionale Cinese II · Pechino'
      }),
      ctaExhibitor: t({
        zh: '展商参展登记',
        en: 'Exhibitor Registration',
        fr: 'Inscription exposant',
        es: 'Registro de expositores',
        de: 'Ausstellerregistrierung',
        it: 'Registrazione Espositori'
      }),
      ctaVisitor: t({
        zh: '观众参观预约',
        en: 'Visitor Registration',
        fr: 'Inscription visiteur',
        es: 'Registro de visitantes',
        de: 'Besucherregistrierung',
        it: 'Registrazione Visitatori'
      }),
      ctaDownload: t({
        zh: '下载招展手册',
        en: 'Download Brochure',
        fr: 'Télécharger la brochure',
        es: 'Descargar folleto',
        de: 'Broschüre herunterladen',
        it: 'Scarica la Brochure'
      }),
      visualBadge: t({
        zh: '传统医药 + 科技 AI',
        en: 'Trad-Med + Tech AI',
        fr: 'Médecine Trad + IA',
        es: 'Med. Tradicional + IA',
        de: 'Trad. Medizin + KI',
        it: 'Med. Tradizionale + IA'
      }),
      visualTitle: t({
        zh: '10,000㎡ 面积翻倍',
        en: '10,000㎡ Double Expansion',
        fr: '10 000㎡ surface doublée',
        es: '10.000㎡ superficie duplicada',
        de: '10.000㎡ doppelte Fläche',
        it: '10.000㎡ superficie raddoppiata'
      }),
      miniCountriesLbl: t({
        zh: '国家地区',
        en: 'Countries',
        fr: 'Pays',
        es: 'Países',
        de: 'Länder',
        it: 'Paesi'
      }),
      miniExpertsLbl: t({
        zh: '外国专家',
        en: 'Experts',
        fr: 'Experts',
        es: 'Expertos',
        de: 'Experten',
        it: 'Esperti'
      }),
      miniForumsLbl: t({
        zh: '平行论坛',
        en: 'Forums',
        fr: 'Forums',
        es: 'Foros',
        de: 'Foren',
        it: 'Forum'
      })
    },
    about: {
      title: t({
        zh: '关于展会',
        en: 'About the Exhibition',
        fr: 'À propos de l’exposition',
        es: 'Sobre la Exposición',
        de: 'Über die Messe',
        it: 'Informazioni sull\'Esposizione'
      }),
      quote: t({
        zh: '“传统医药是人类文明创造的成果，需要代代守护、传承精华，也需要与时俱进、守正创新。”',
        en: '"Traditional medicine, an achievement of human civilization, must be preserved and its essence passed down from generation to generation. It must also advance with the times, uphold its integrity while promoting innovation."',
        fr: '"La médecine traditionnelle, une réussite de la civilisation humaine, doit être préservée et son essence transmise de génération en génération. Elle doit également progresser avec son temps, maintenir son intégrité tout en favorisant l’innovation."',
        es: '"La medicina tradicional, un logro de la civilización humana, debe ser preservada y su esencia transmitida de generación en generación. También debe avanzar con los tiempos, manteniendo su integridad y promoviendo la innovación."',
        de: '"Die traditionelle Medizin, eine Errungenschaft der menschlichen Zivilisation, muss bewahrt und ihr Wesen von Generation zu Generation weitergegeben werden. Sie muss auch mit der Zeit gehen und ihre Integrität wahren, während sie gleichzeitig Innovationen fördert."',
        it: '"La medicina tradizionale, un traguardo della civiltà umana, deve essere preservata e la sua essenza tramandata di generazione in generazione. Deve anche avanzare con i tempi, mantenendo la sua integrità e promuovendo l\'innovazione."'
      }),
      quoteAuthor: t({
        zh: '习近平主席',
        en: 'President Xi Jinping',
        fr: 'Le Président Xi Jinping',
        es: 'Presidente Xi Jinping',
        de: 'Präsident Xi Jinping',
        it: 'Presidente Xi Jinping'
      }),
      desc1: t({
        zh: '2026北京国际传统医药展览会是在中国政府大力支持下，由北京市人民政府、国家卫生健康委员会、国家中医药管理局、国家药品监督管理局共同主办的全球传统医药领域盛会。展会将深度融入全球卫生体系，促进传统医药文化创造性转化、创新性发展。',
        en: 'Under the strong support of the Chinese government, the 2026 Beijing International Traditional Healthcare Exhibition is a global grand event jointly hosted by the People\'s Government of Beijing Municipality, the National Health Commission, the National Administration of Traditional Chinese Medicine, and the National Medical Products Administration. It will deeply integrate into the global healthcare system and promote the creative transformation and innovative development of traditional medicine.',
        fr: 'Avec le soutien indéfectible du gouvernement chinois, l’Exposition internationale de la médecine traditionnelle de Pékin 2026 est un grand événement mondial co-organisé par le gouvernement populaire de la municipalité de Pékin, la Commission nationale de la santé, l’Administration nationale de la médecine traditionnelle chinoise et l’Administration nationale des produits médicaux. Elle s’intégrera profondément dans le système de santé mondial et favorisera la transformation créative et le développement innovant de la médecine traditionnelle.',
        es: 'Con el firme apoyo del gobierno chino, la Exposición Internacional de Medicina Tradicional de Pekín 2026 es un gran evento mundial coorganizado por el Gobierno Popular de la Municipalidad de Pekín, la Comisión Nacional de Salud, la Administración Nacional de Medicina Tradicional China y la Administración Nacional de Productos Médicos. Se integrará profundamente en el sistema de salud global y promoverá la transformación creativa y el desarrollo innovador de la medicina tradicional.',
        de: 'Unter der starken Unterstützung der chinesischen Regierung ist die Peking Internationale Ausstellung für Traditionelle Medizin 2026 eine weltweite Großveranstaltung, die gemeinsam von der Volksregierung der Stadt Peking, der Nationalen Gesundheitskommission, der Nationalen Verwaltung für Traditionelle Chinesische Medizin und der Nationalen Behörde für Medizinprodukte veranstaltet wird. Sie wird sich tief in das globale Gesundheitssystem integrieren und die kreative Transformation und innovative Entwicklung der traditionellen Medizin fördern.',
        it: 'Con il forte sostegno del governo cinese, l\'Esposizione Internazionale di Medicina Tradizionale di Pechino 2026 è un grande evento globale ospitato congiuntamente dal Governo Popolare della Municipalità di Pechino, dalla Commissione Sanitaria Nazionale, dall\'Amministrazione Nazionale della Medicina Tradizionale Cinese e dall\'Amministrazione Nazionale dei Prodotti Medici. Si integrerà profondamente nel sistema sanitario globale e promuoverà la trasformazione creativa e lo sviluppo innovativo della medicina tradizionale.'
      }),
      desc2: t({
        zh: '本届展会面积扩容至10,000平方米，较上届面积翻倍。同期同地举办2026世界传统医药大会，实现“会”“展”双向赋能，预计吸引100多个国家和地区的外宾代表，近千名外国专家学者，以及数以万计的行业采购商，是开拓国际市场、政企交流及品牌翱翔的首选平台。',
        en: 'The exhibition area has been expanded to 10,000 square meters, doubling the size of the previous session. The 2026 World Conference on Traditional Medicine will be held concurrently at the same venue, achieving mutual empowerment between the "Conference" and "Exhibition". It is expected to attract foreign delegates from over 100 countries and regions, nearly 1,000 foreign experts and scholars, and tens of thousands of professional buyers. It is the premier platform for international market expansion, government-enterprise networking, and brand elevation.',
        fr: 'La surface d’exposition a été étendue à 10 000 mètres carrés, doublant ainsi la taille de la session précédente. La Conférence mondiale sur la médecine traditionnelle 2026 se tiendra simultanément au même endroit, réalisant une synergie entre la « Conférence » et l’« Exposition ». Elle devrait attirer des délégués étrangers de plus de 100 pays et régions, près de 1 000 experts et universitaires internationaux, ainsi que des dizaines de milliers d’acheteurs professionnels. C’est la plateforme idéale pour l’expansion sur le marché international, les échanges public-privé et la valorisation des marques.',
        es: 'El área de exposición se ha ampliado a 10.000 metros cuadrados, duplicando el tamaño de la sesión anterior. La Conferencia Mundial de Medicina Tradicional 2026 se celebrará simultáneamente en el mismo lugar, logrando una potenciación mutua entre el "Congreso" y la "Exposición". Se espera atraer a delegados extranjeros de más de 100 países y regiones, cerca de 1.000 expertos y académicos extranjeros, y decenas de miles de compradores profesionales. Es la plataforma idónea para la expansión en el mercado internacional, las redes público-privadas y la elevación de marcas.',
        de: 'Die Ausstellungsfläche wurde auf 10.000 Quadratmeter erweitert und damit im Vergleich zur vorherigen Sitzung verdoppelt. Die Weltkonferenz für Traditionelle Medizin 2026 findet zeitgleich am selben Ort statt, wodurch eine gegenseitige Stärkung von „Konferenz“ und „Ausstellung“ erreicht wird. Es werden ausländische Delegierte aus über 100 Ländern und Regionen, fast 1.000 ausländische Experten und Wissenschaftler sowie Zehntausende von Fachkäufern erwartet. Es ist die führende Plattform für die internationale Marktexpansion, den Austausch zwischen Behörden und Unternehmen sowie die Markenbekanntheit.',
        it: 'L\'area espositiva è stata ampliata a 10.000 metri quadrati, raddoppiando le dimensioni della sessione precedente. La Conferenza Mondiale sulla Medicina Tradizionale 2026 si terrà contemporaneamente nella stessa sede, realizzando un potenziamento reciproco tra "Conferenza" ed "Esposizione". Si prevede di attrarre delegati stranieri da oltre 100 paesi e regioni, quasi 1.000 esperti e accademici stranieri e decine di migliaia di acquirenti professionali. È la piattaforma ideale per l\'espansione sul mercato internazionale, la rete pubblico-privata e l\'elevazione del marchio.'
      }),
      statAreaVal: '10,000+',
      statAreaLbl: t({
        zh: '展示面积 (㎡)',
        en: 'Exhibition Area (㎡)',
        fr: 'Surface d\'exposition (㎡)',
        es: 'Área de Exposición (㎡)',
        de: 'Ausstellungsfläche (㎡)',
        it: 'Area Espositiva (㎡)'
      }),
      statExhibitorVal: '150+',
      statExhibitorLbl: t({
        zh: '拟邀参展商',
        en: 'Expected Exhibitors',
        fr: 'Exposants attendus',
        es: 'Expositores previstos',
        de: 'Erwartete Aussteller',
        it: 'Espositori previsti'
      }),
      statVisitorVal: '11,000+',
      statVisitorLbl: t({
        zh: '预计专业观众 (人次)',
        en: 'Expected Visitors',
        fr: 'Visiteurs attendus',
        es: 'Visitantes previstos',
        de: 'Erwartete Besucher',
        it: 'Visitatori previsti'
      }),
      statDelegatesVal: '3,500+',
      statDelegatesLbl: t({
        zh: '大会参会代表',
        en: 'Conference Delegates',
        fr: 'Délégués à la conférence',
        es: 'Delegados del Congreso',
        de: 'Konferenzteilnehmer',
        it: 'Delegati della Conferenza'
      })
    },
    zones: {
      title: t({
        zh: '展区规划',
        en: 'Exhibition Zones',
        fr: 'Zones d’exposition',
        es: 'Zonas de Exposición',
        de: 'Ausstellungsbereiche',
        it: 'Zone Espositive'
      }),
      subtitle: t({
        zh: '全产业链多维展示，重点聚焦“传统医药+科技”创新前沿',
        en: 'Multi-dimensional display of the entire industrial chain, focusing on the frontiers of "Traditional Medicine + Technology"',
        fr: 'Présentation multidimensionnelle de toute la chaîne industrielle, axée sur les frontières de la « Médecine traditionnelle + Technologie »',
        es: 'Presentación multidimensional de toda la cadena industrial, centrada en las fronteras de "Medicina Tradicional + Tecnología"',
        de: 'Mehrdimensionale Darstellung der gesamten Industriekette, mit Fokus auf die Grenzen von „Traditionelle Medizin + Technologie“',
        it: 'Presentazione multidimensionale dell\'intera filiera industriale, con focus sulle frontiere della "Medicina Tradizionale + Tecnologia"'
      }),
      z1Title: t({
        zh: '传统医药产品展区',
        en: 'Traditional Medicine Products Zone',
        fr: 'Zone des produits de médecine traditionnelle',
        es: 'Zona de Productos de Medicina Tradicional',
        de: 'Bereich für Traditionelle Medizinprodukte',
        it: 'Zona Prodotti di Medicina Tradizionale'
      }),
      z1Desc: t({
        zh: '重点展示国内外传统医药药材及饮片、民族特色药、配方颗粒、植物药（天然药物）等。',
        en: 'Focus on showcasing domestic and international TCM medicinal materials and decoction pieces, ethnic featured medicines, formula granules, botanical medicines (natural medicines), etc.',
        fr: 'Présentation de matières premières et de préparations de médecine traditionnelle chinoise, de médecines ethniques, de granulés de formule, de médicaments botaniques (médicaments naturels), etc.',
        es: 'Presentación de materias primas y preparados de medicina tradicional, medicinas étnicas, gránulos de fórmula, medicamentos botánicos (medicamentos naturales), etc.',
        de: 'Schwerpunkt auf der Präsentation von Rohstoffen und Zubereitungen der traditionellen Medizin, ethnischen Heilmitteln, Rezepturgranulaten, pflanzlichen Arzneimitteln (Naturheilmitteln) usw.',
        it: 'Focus sulla presentazione di materie prime e preparati di medicina tradizionale, medicine etniche, granuli formulati, farmaci botanici (farmaci naturali), ecc.'
      }),
      z2Title: t({
        zh: '传统医疗设备展区',
        en: 'Traditional Medical Equipment Zone',
        fr: 'Zone des équipements médicaux traditionnels',
        es: 'Zona de Equipos Médicos Tradicionales',
        de: 'Bereich für Traditionelle Medizinische Geräte',
        it: 'Zona Apparecchiature Mediche Tradizionali'
      }),
      z2Desc: t({
        zh: '重点展示国内外传统医药医疗器械及设备、传统医药生产及煎制设备、针灸、艾灸等特色疗法器具，诊断治疗仪器、健康监测及管理设备等。',
        en: 'Focus on showcasing domestic and international TCM medical devices, production and decoction equipment, characteristic therapy instruments for acupuncture and moxibustion, diagnostic and therapeutic instruments, health monitoring and management equipment.',
        fr: 'Présentation de dispositifs médicaux, d’équipements de production et de décoction, d’instruments de thérapie par acupuncture et moxibustion, d’instruments de diagnostic et de gestion de la santé.',
        es: 'Presentación de dispositivos médicos, equipos de producción y decocción, instrumentos de terapia por acupuntura y moxibustión, instrumentos de diagnóstico y equipos de gestión de la salud.',
        de: 'Präsentation von Medizinprodukten, Produktions- und Dekoktionsanlagen, Akupunktur- und Moxibustionstherapieinstrumenten, Diagnoseinstrumenten und Geräten für das Gesundheitsmanagement.',
        it: 'Focus sulla presentazione di dispositivi medici, apparecchiature di produzione e decozione, strumenti terapeutici per agopuntura e moxibustione, strumenti diagnostici e apparecchiature per la gestione della salute.'
      }),
      z3Title: t({
        zh: '传统医药数智创新展区',
        en: 'Digital & Intelligent Innovation Zone',
        fr: 'Zone d\'innovation numérique et intelligente',
        es: 'Zona de Innovación Digital e Inteligente',
        de: 'Bereich für Digitale und Intelligente Innovation',
        it: 'Zona Innovazione Digitale e Intelligente'
      }),
      z3Desc: t({
        zh: '重点展示国内外传统医药大模型、智慧医疗、AI医疗、智慧养老等数字化产品和技术，展现科技赋能中医药的最新成果。',
        en: 'Focus on showcasing domestic and international digital products and technologies such as TCM large models, smart healthcare, AI medical services, and smart elderly care, reflecting the latest achievements of technology-enabled traditional medicine.',
        fr: 'Présentation de produits et technologies numériques tels que les grands modèles de médecine traditionnelle, la santé connectée, l’IA médicale et les soins intelligents aux personnes âgées, illustrant les derniers apports de la technologie.',
        es: 'Presentación de productos y tecnologías digitales como grandes modelos de medicina tradicional, salud conectada, IA médica y cuidado inteligente de ancianos, ilustrando los últimos aportes de la tecnología.',
        de: 'Präsentation von digitalen Produkten und Technologien wie großen Modellen für traditionelle Medizin, vernetzter Gesundheit, medizinischer KI und intelligenter Altenpflege, die die neuesten Beiträge der Technologie veranschaulichen.',
        it: 'Focus sulla presentazione di prodotti e tecnologie digitali come i grandi modelli di medicina tradizionale, sanità connessa, IA medica e assistenza intelligente agli anziani, che illustrano i più recenti contributi della tecnologia.'
      }),
      z4Title: t({
        zh: '传统疗法及融合服务展区',
        en: 'Traditional Therapies & Integrated Services Zone',
        fr: 'Zone des thérapies traditionnelles & services intégrés',
        es: 'Zona de Terapias Tradicionales y Servicios Integrados',
        de: 'Bereich für Traditionelle Therapien & Integrierte Dienstleistungen',
        it: 'Zona Terapie Tradizionali e Servizi Integrati'
      }),
      z4Desc: t({
        zh: '重点展示国内外传统天然疗法、国际教育培训、中医药旅游、远程医疗、传统医药化妆品及商业服务等。',
        en: 'Focus on showcasing domestic and international traditional natural therapies, international education and training, TCM tourism, telemedicine, TCM cosmetics, and commercial services.',
        fr: 'Présentation de thérapies naturelles traditionnelles, d’éducation et de formation internationales, de tourisme lié à la médecine traditionnelle, de télémédecine, de cosmétiques traditionnels et de services commerciaux.',
        es: 'Presentación de terapias naturales tradicionales, educación y formación internacionales, turismo de medicina tradicional, telemedicina, cosméticos tradicionales y servicios comerciales.',
        de: 'Präsentation von traditionellen Naturheilverfahren, internationaler Bildung und Ausbildung, Medizintourismus, Telemedizin, traditioneller Kosmetik und kommerziellen Dienstleistungen.',
        it: 'Focus sulla presentazione di terapie naturali tradizionali, istruzione e formazione internazionali, turismo della medicina tradizionale, telemedicina, cosmetici tradizionali e servizi commerciali.'
      }),
      z5Title: t({
        zh: '天然健康产品展区',
        en: 'Natural Health Products Zone',
        fr: 'Zone des produits de santé naturels',
        es: 'Zona de Productos de Salud Naturales',
        de: 'Bereich für Natürliche Gesundheitsprodukte',
        it: 'Zona Prodotti per la Salute Naturali'
      }),
      z5Desc: t({
        zh: '重点展示国内外传统医药康养产品、食药同源产品、特医食品、食疗药膳、滋补膏方、膳食补充剂等。',
        en: 'Focus on showcasing domestic and international TCM wellness products, medicinal and edible homologous products, special medical food, medicinal cuisines, tonic ointments, and dietary supplements.',
        fr: 'Présentation de produits de bien-être, de produits homologues médicaux et comestibles, d’aliments médicaux spéciaux, de cuisines médicinales, d’onguents toniques et de compléments alimentaires.',
        es: 'Presentación de productos de bienestar, productos homólogos médicos y comestibles, alimentos médicos especiales, cocinas medicinales, ungüentos tónicos y suplementos dietéticos.',
        de: 'Präsentation von Wellnessprodukten, medizinischen und essbaren homologen Produkten, speziellen medizinischen Lebensmitteln, medizinischen Küchen, stärkenden Salben und Nahrungsergänzungsmitteln.',
        it: 'Focus sulla presentazione di prodotti per il benessere, prodotti omologhi medici e commestibili, alimenti speciali a fini medici, cucine medicinali, unguenti tonici e integratori alimentari.'
      })
    },
    sponsorship: {
      title: t({
        zh: '合作伙伴与赞助方案',
        en: 'Partnership & Sponsorship Packages',
        fr: 'Partenariats et formules de sponsoring',
        es: 'Patrocinio y Fórmulas de Patrocinio',
        de: 'Partnerschaften und Sponsoring-Pakete',
        it: 'Partnership e Formule di Sponsorizzazione'
      }),
      subtitle: t({
        zh: '多层级尊享权益，助力企业精准对接政府资源与全球采购商',
        en: 'Multi-level exclusive benefits to help enterprises precisely connect with government resources and global buyers',
        fr: 'Avantages exclusifs à plusieurs niveaux pour aider les entreprises à se connecter précisément avec les ressources publiques et les acheteurs mondiaux',
        es: 'Beneficios exclusivos a varios niveles para ayudar a las empresas a conectarse precisamente con los recursos públicos y los compradores globales',
        de: 'Exklusive Vorteile auf mehreren Ebenen, die Unternehmen dabei helfen, sich gezielt mit öffentlichen Ressourcen und globalen Käufern zu vernetzen',
        it: 'Vantaggi esclusivi a più livelli per aiutare le imprese a connettersi precisamente con le risorse pubbliche e gli acquirenti globali'
      }),
      t1Title: t({
        zh: '灵芝级合作伙伴',
        en: 'Lingzhi Partner',
        fr: 'Partenaire de niveau Lingzhi',
        es: 'Socio de Nivel Lingzhi',
        de: 'Lingzhi-Level Partner',
        it: 'Partner di Livello Lingzhi'
      }),
      t1Price: '¥ 2,000,000',
      t1Limit: t({
        zh: '限 1 家',
        en: 'Max 1 Sponsor',
        fr: 'Max 1 sponsor',
        es: 'Máx. 1 patrocinador',
        de: 'Max. 1 Sponsor',
        it: 'Max 1 sponsor'
      }),
      t2Title: t({
        zh: '当归级合作伙伴',
        en: 'Danggui Partner',
        fr: 'Partenaire de niveau Danggui',
        es: 'Socio de Nivel Danggui',
        de: 'Danggui-Level Partner',
        it: 'Partner di Livello Danggui'
      }),
      t2Price: '¥ 1,500,000',
      t2Limit: t({
        zh: '限 2 家',
        en: 'Max 2 Sponsors',
        fr: 'Max 2 sponsors',
        es: 'Máx. 2 patrocinadores',
        de: 'Max. 2 Sponsoren',
        it: 'Max 2 sponsor'
      }),
      t3Title: t({
        zh: '茯苓级合作伙伴',
        en: 'Fuling Partner',
        fr: 'Partenaire de niveau Fuling',
        es: 'Socio de Nivel Fuling',
        de: 'Fuling-Level Partner',
        it: 'Partner di Livello Fuling'
      }),
      t3Price: '¥ 1,000,000',
      t3Limit: t({
        zh: '限 5 家',
        en: 'Max 5 Sponsors',
        fr: 'Max 5 sponsors',
        es: 'Máx. 5 patrocinadores',
        de: 'Max. 5 Sponsoren',
        it: 'Max 5 sponsor'
      }),
      // Comparative Table Headers
      thBenefit: t({
        zh: '赞助权益项目',
        en: 'Benefits & Privileges',
        fr: 'Avantages & Privilèges',
        es: 'Beneficios y Privilegios',
        de: 'Vorteile & Privilegien',
        it: 'Vantaggi e Privilegi'
      }),
      // Row items
      r1: t({
        zh: '免费核心展位面积',
        en: 'Free Core Booth Area',
        fr: 'Surface de stand gratuite en zone cœur',
        es: 'Superficie de stand gratuita en zona central',
        de: 'Kostenlose Kernstandfläche',
        it: 'Superficie stand gratuita in area centrale'
      }),
      r1Lingzhi: t({
        zh: '约 135 ㎡',
        en: 'Approx 135 ㎡',
        fr: 'Env. 135 ㎡',
        es: 'Aprox. 135 ㎡',
        de: 'Ca. 135 ㎡',
        it: 'Circa 135 ㎡'
      }),
      r1Danggui: t({
        zh: '约 108 ㎡',
        en: 'Approx 108 ㎡',
        fr: 'Env. 108 ㎡',
        es: 'Aprox. 108 ㎡',
        de: 'Ca. 108 ㎡',
        it: 'Circa 108 ㎡'
      }),
      r1Fuling: t({
        zh: '约 81 ㎡',
        en: 'Approx 81 ㎡',
        fr: 'Env. 81 ㎡',
        es: 'Aprox. 81 ㎡',
        de: 'Ca. 81 ㎡',
        it: 'Circa 81 ㎡'
      }),
      r2: t({
        zh: '世界传统医药大会平行论坛发言',
        en: 'Speaking Slot at Parallel Forum',
        fr: 'Intervention au forum parallèle',
        es: 'Intervención en foro paralelo',
        de: 'Redebeitrag im Parallelforum',
        it: 'Intervento al forum parallelo'
      }),
      r3: t({
        zh: '特邀海外/国内考察团参观企业',
        en: 'Inspection Tour of Enterprise',
        fr: 'Visite de l\'entreprise par la délégation',
        es: 'Visita de la empresa por la delegación',
        de: 'Besuch des Unternehmens durch die Delegation',
        it: 'Visita dell\'azienda da parte della delegazione'
      }),
      r4: t({
        zh: '专属中二期VIP接待室 / 停车位',
        en: 'Exclusive VIP Room & Parking',
        fr: 'Salon VIP exclusif & Place de parking',
        es: 'Sala VIP exclusiva y plaza de aparcamiento',
        de: 'Exklusive VIP-Lounge & Parkplatz',
        it: 'Lounge VIP esclusiva e posto auto'
      }),
      r4Lingzhi: t({
        zh: '接待室 + 专属车位',
        en: 'VIP Room + Parking',
        fr: 'Salon + Parking',
        es: 'Sala + Aparcamiento',
        de: 'Lounge + Parken',
        it: 'Lounge + Parcheggio'
      }),
      r4Danggui: t({
        zh: '专属车位',
        en: 'VIP Parking Only',
        fr: 'Parking uniquement',
        es: 'Aparcamiento únicamente',
        de: 'Nur Parkplatz',
        it: 'Solo parcheggio'
      }),
      r4Fuling: t({
        zh: '提供便利协助',
        en: 'Assistance Provided',
        fr: 'Assistance fournie',
        es: 'Asistencia prestada',
        de: 'Hilfe bereitgestellt',
        it: 'Assistenza fornita'
      }),
      r5: t({
        zh: '国家/省市中医药局领导巡馆接待',
        en: 'Government Leaders Tour Reception',
        fr: 'Accueil lors de la visite des officiels',
        es: 'Recepción en la visita de los oficiales',
        de: 'Empfang beim Besuch der Beamten',
        it: 'Accoglienza alla visita degli ufficiali'
      }),
      r6: t({
        zh: '专属定制常态化对接活动 (场)',
        en: 'Custom Matchmaking Events',
        fr: 'Événements de mise en relation personnalisés',
        es: 'Eventos de emparejamiento personalizados',
        de: 'Maßgeschneiderte Matchmaking-Events',
        it: 'Eventi di matchmaking personalizzati'
      }),
      r6Val: t({
        zh: '1 场',
        en: '1 Event',
        fr: '1 événement',
        es: '1 evento',
        de: '1 Event',
        it: '1 evento'
      }),
      r7: t({
        zh: '首席/大众/行业媒体专访报道',
        en: 'Media Exclusive Interview',
        fr: 'Interview exclusive par les médias',
        es: 'Entrevista exclusiva de los medios',
        de: 'Exklusivinterview durch die Medien',
        it: 'Intervista esclusiva dei media'
      }),
      r7Lingzhi: t({
        zh: '央媒 + 行业专访',
        en: 'State & Industry Media',
        fr: 'Médias d\'État & d\'industrie',
        es: 'Medios estatales y de la industria',
        de: 'Staats- & Fachmedien',
        it: 'Media statali e di settore'
      }),
      r7Danggui: t({
        zh: '行业媒体专访',
        en: 'Industry Media Only',
        fr: 'Médias d\'industrie uniquement',
        es: 'Medios de la industria únicamente',
        de: 'Nur Fachmedien',
        it: 'Solo media di settore'
      }),
      r7Fuling: t({
        zh: '联合发布报道',
        en: 'Joint Press Release',
        fr: 'Communiqué de presse conjoint',
        es: 'Comunicado de prensa conjunto',
        de: 'Gemeinsame Pressemitteilung',
        it: 'Comunicato stampa congiunto'
      }),
      r8: t({
        zh: '广告展位 (会刊/国家会议中心)',
        en: 'Ad Placements in Venue / Directory',
        fr: 'Emplacements publicitaires dans le salon',
        es: 'Emplacements publicitarios en la feria',
        de: 'Werbeplatzierungen in der Messe',
        it: 'Spazi pubblicitari in fiera'
      }),
      stdExhibitionTitle: t({
        zh: '标准展位参展 (9㎡/个)',
        en: 'Standard Booth (9㎡ each)',
        fr: 'Stand standard (9㎡ chacun)',
        es: 'Stand estándar (9㎡ cada uno)',
        de: 'Standardstand (je 9㎡)',
        it: 'Stand standard (9㎡ ciascuno)'
      }),
      stdExhibitionPrice: t({
        zh: '价格：18,000 元/个 (或 2,600 美元/个)',
        en: 'Price: 18,000 RMB (or 2,600 USD) each',
        fr: 'Prix: 18 000 RMB (ou 2 600 USD) chacun',
        es: 'Precio: 18.000 RMB (o 2.600 USD) cada uno',
        de: 'Preis: 18.000 RMB (oder 2.600 USD) pro Stand',
        it: 'Prezzo: 18.000 RMB (o 2.600 USD) ciascuno'
      }),
      rawExhibitionTitle: t({
        zh: '光地展位参展 (36㎡起租)',
        en: 'Raw Space (Min 36㎡)',
        fr: 'Espace nu (Min 36㎡)',
        es: 'Espacio libre (Mín. 36㎡)',
        de: 'Rohfläche (Min. 36㎡)',
        it: 'Spazio grezzo (Min 36㎡)'
      }),
      rawExhibitionPrice: t({
        zh: '价格：1,800 元/㎡ (或 260 美元/㎡)',
        en: 'Price: 1,800 RMB (or 260 USD) per ㎡',
        fr: 'Prix: 1 800 RMB (ou 260 USD) par ㎡',
        es: 'Precio: 1.800 RMB (o 260 USD) por ㎡',
        de: 'Preis: 1.800 RMB (oder 260 USD) pro ㎡',
        it: 'Prezzo: 1.800 RMB (o 260 USD) per ㎡'
      }),
      note: t({
        zh: '* 以上赞助及展位价格均为含税价格。具体赞助回馈遵循一事一议原则，以最终合同为准。',
        en: '* All prices are tax-inclusive. Detailed sponsorship benefits follow the one-case-one-discussion principle and are subject to the final contract.',
        fr: '* Tous les prix s\'entendent taxes comprises. Les avantages détaillés font l\'objet d\'une discussion au cas par cas et dépendent du contrat final.',
        es: '* Todos los precios incluyen impuestos. Los beneficios detallados se discuten caso por caso y están sujetos al contrato final.',
        de: '* Alle Preise verstehen sich inklusive Steuern. Die detaillierten Leistungen werden im Einzelfall besprochen und richten sich nach dem endgültigen Vertrag.',
        it: '* Tutti i prezzi sono comprensivi di tasse. I vantaggi dettagliati sono discussi caso per caso e sono soggetti al contratto finale.'
      }),
      compare: t({
        zh: '点击对比权益',
        en: 'Select to compare',
        fr: 'Sélectionner pour comparer',
        es: 'Seleccionar para comparar',
        de: 'Zum Vergleichen wählen',
        it: 'Seleziona per confrontare'
      }),
      popular: t({
        zh: '推荐',
        en: 'Recommended',
        fr: 'Recommandé',
        es: 'Recomendado',
        de: 'Empfohlen',
        it: 'Consigliato'
      }),
      stdBadge: t({
        zh: '标准展位',
        en: 'Standard Booth',
        fr: 'Stand standard',
        es: 'Stand estándar',
        de: 'Standardstand',
        it: 'Stand standard'
      }),
      rawBadge: t({
        zh: '光地展位',
        en: 'Raw Space',
        fr: 'Espace nu',
        es: 'Espacio libre',
        de: 'Rohfläche',
        it: 'Spazio grezzo'
      }),
      included: t({
        zh: '包含',
        en: 'Included',
        fr: 'Inclus',
        es: 'Incluido',
        de: 'Inbegriffen',
        it: 'Incluso'
      }),
      excluded: t({
        zh: '不包含',
        en: 'Not included',
        fr: 'Non inclus',
        es: 'No incluido',
        de: 'Nicht enthalten',
        it: 'Non incluso'
      })
    },
    forums: {
      title: t({
        zh: '同期活动与论坛',
        en: 'Co-located Forums & Events',
        fr: 'Forums & Événements connexes',
        es: 'Foros y Eventos Relacionados',
        de: 'Parallelforen & Veranstaltungen',
        it: 'Forum ed Eventi Concomitanti'
      }),
      subtitle: t({
        zh: '高水平学术对话、政策闭门会议与精准供需对接，激发展会无限活力',
        en: 'High-level academic dialogues, closed-door policy meetings, and precise matching to inspire limitless vitality',
        fr: 'Dialogues académiques de haut niveau, réunions politiques à huis clos et mise en relation précise pour inspirer une vitalité illimitée',
        es: 'Diálogos académicos de alto nivel, reuniones políticas a puerta cerrada y emparejamiento preciso para inspirar una vitalidad ilimitada',
        de: 'Hochwertige akademische Dialoge, politische Treffen hinter verschlossenen Türen und gezieltes Matchmaking für grenzenlose Vitalität',
        it: 'Dialoghi accademici di alto livello, incontri politici a porte chiuse e matchmaking mirato per ispirare una vitalità illimitata'
      }),
      f1: t({
        zh: '人工智能与传统医药论坛',
        en: 'AI and Traditional Medicine Forum',
        fr: 'Forum sur l\'intelligence artificielle et la médecine traditionnelle',
        es: 'Foro sobre Inteligencia Artificial y Medicina Tradicional',
        de: 'Forum für Künstliche Intelligenz und Traditionelle Medizin',
        it: 'Forum sull\'Intelligenza Artificiale e la Medicina Tradizionale'
      }),
      f2: t({
        zh: '传统医药教育与传承论坛',
        en: 'Traditional Medicine Education Forum',
        fr: 'Forum sur l\'éducation en médecine traditionnelle',
        es: 'Foro de Educación en Medicina Tradicional',
        de: 'Forum für Bildung in Traditioneller Medizin',
        it: 'Forum sull\'Istruzione in Medicina Tradizionale'
      }),
      f3: t({
        zh: '科学研究与循证医学论坛',
        en: 'Scientific Research & Evidence-Based Medicine Forum',
        fr: 'Forum sur la recherche scientifique & la médecine factuelle',
        es: 'Foro de Investigación Científica y Medicina Basada en la Evidencia',
        de: 'Forum für Wissenschaftliche Forschung & Evidenzbasierte Medizin',
        it: 'Forum sulla Ricerca Scientifica e la Medicina Basata sull\'Evidenza'
      }),
      f4: t({
        zh: '传统医药国际标准论坛',
        en: 'Traditional Medicine International Standards Forum',
        fr: 'Forum sur les normes internationales de la médecine traditionnelle',
        es: 'Foro de Normas Internacionales de la Medicina Tradicional',
        de: 'Forum für Internationale Standards der Traditionellen Medizin',
        it: 'Forum sugli Standard Internazionali della Medicina Tradizionale'
      }),
      f5: t({
        zh: '草药质量安全与可持续发展论坛',
        en: 'Herbal Quality Safety & Sustainable Development Forum',
        fr: 'Forum sur la sécurité et le développement durable des plantes médicinales',
        es: 'Foro de Seguridad y Desarrollo Sostenible de las Plantas Medicinales',
        de: 'Forum für Sicherheit und Nachhaltige Entwicklung von Heilkräutern',
        it: 'Forum sulla Sicurezza e sullo Sviluppo Sostenibile delle Erbe Officinali'
      }),
      f6: t({
        zh: '药物监管与传统产业创新论坛',
        en: 'Drug Regulation & Traditional Industry Innovation Forum',
        fr: 'Forum sur la réglementation & l\'innovation industrielle',
        es: 'Foro de Regulación y Innovación Industrial',
        de: 'Forum für Arzneimittelregulierung & Industrielle Innovation',
        it: 'Forum sulla Regolamentazione e l\'Innovazione Industriale'
      }),
      f7: t({
        zh: '传统医学与现代医学融合论坛',
        en: 'Integration of Traditional & Modern Medicine Forum',
        fr: 'Forum sur l\'intégration de la médecine traditionnelle & moderne',
        es: 'Foro de Integración de la Medicina Tradicional y Moderna',
        de: 'Forum für die Integration von Traditioneller & Moderner Medizin',
        it: 'Forum sull\'Integrazione della Medicina Tradizionale e Moderna'
      }),
      f8: t({
        zh: '世界针灸与艾灸疗法论坛',
        en: 'Acupuncture & Moxibustion Therapy Forum',
        fr: 'Forum sur la thérapie par acupuncture & moxibustion',
        es: 'Foro de Terapia por Acupuntura y Moxibustión',
        de: 'Forum für Akupunktur- & Moxibustionstherapie',
        it: 'Forum sulla Terapia con Agopuntura e Moxibustione'
      }),
      activityTitle: t({
        zh: '常态化商务对接项目',
        en: 'Regular Business Matchmaking Programs',
        fr: 'Programmes de mise en relation commerciale réguliers',
        es: 'Programas de Emparejamiento Comercial Regulares',
        de: 'Regelmäßige Business-Matchmaking-Programme',
        it: 'Programmi Regolari di Matchmaking Aziendale'
      }),
      actDomesticTitle: t({
        zh: '国内常态化对接 (拟办 4 场)',
        en: 'Domestic Matchmaking (4 Events Planned)',
        fr: 'Mise en relation nationale (4 événements prévus)',
        es: 'Emparejamiento nacional (4 eventos previstos)',
        de: 'Inländisches Matchmaking (4 Events geplant)',
        it: 'Matchmaking nazionale (4 eventi pianificati)'
      }),
      actDomesticDesc: t({
        zh: '聚焦临床实操、政策落地、医工融合等核心需求。在北京、上海、深圳、广州、武汉、成都等重点区域开展小规模精准对接。',
        en: 'Focusing on clinical practice, policy implementation, and medical-engineering integration. Organize small-scale precise matchmaking in key regions including Beijing, Shanghai, Shenzhen, Guangzhou, Wuhan, and Chengdu.',
        fr: 'Axé sur la pratique clinique, la mise en œuvre des politiques et l’intégration médicale. Organisation de rencontres précises dans les régions clés : Pékin, Shanghai, Shenzhen, Canton, Wuhan, Chengdu.',
        es: 'Centrado en la práctica clínica, la aplicación de políticas y la integración médica. Organización de encuentros precisos en las regiones clave: Pekín, Shanghái, Shenzhen, Cantón, Wuhan, Chengdu.',
        de: 'Fokus auf klinischer Praxis, Umsetzung von Richtlinien und medizinischer Integration. Organisation gezielter Treffen in den Schlüsselregionen: Peking, Shanghai, Shenzhen, Guangzhou, Wuhan, Chengdu.',
        it: 'Focus sulla pratica clinica, l\'attuazione delle politiche e l\'integrazione medica. Organizzazione di incontri mirati nelle regioni chiave: Pechino, Shanghai, Shenzhen, Canton, Wuhan, Chengdu.'
      }),
      actOverseasTitle: t({
        zh: '海外常态化出海巡展 (拟办 3 场)',
        en: 'Overseas Roadshows (3 Events Planned)',
        fr: 'Tournées internationales (3 événements prévus)',
        es: 'Giras internacionales (3 eventos previstos)',
        de: 'Auslands-Roadshows (3 Events geplant)',
        it: 'Tour internazionali (3 eventi pianificati)'
      }),
      actOverseasDesc: t({
        zh: '提供一站式市场咨询、出海合规解读及精准外商对接。拟落地项目包括：德国杜塞尔多夫传统医药系列活动、马来西亚中医药专题展、中非时尚健康博览会展区。',
        en: 'Providing one-stop market consulting, compliance interpretations, and foreign merchant matching. Planned projects include: Germany Düsseldorf Traditional Medicine Series, Malaysia TCM Themed Exhibition, Central Africa Health Zone.',
        fr: 'Services de conseil, d’interprétation de la conformité et de mise en relation d’affaires. Projets prévus : Allemagne Düsseldorf, Malaisie Exposition thématique MTC, Afrique centrale Zone Santé.',
        es: 'Servicios de consultoría, interpretación de conformidad y emparejamiento comercial. Proyectos previstos: Alemania Düsseldorf, Malasia Exposición temática MTC, África Central Zona Salud.',
        de: 'Beratungsleistungen, Konformitätsinterpretationen und Business-Matchmaking. Geplante Projekte: Deutschland Düsseldorf, Malaysia TCM-Themenausstellung, Zentralafrika Gesundheitsbereich.',
        it: 'Servizi di consulenza, interpretazione della conformità e matchmaking commerciale. Progetti previsti: Germania Düsseldorf, Malaysia Esposizione tematica MTC, Africa Centrale Zona Salute.'
      })
    },
    partners: {
      title: t({
        zh: '权威主办 · 鼎力支持',
        en: 'Hosted & Supported by Leading Authorities',
        fr: 'Organisée et soutenue par des autorités de premier plan',
        es: 'Organizada y respaldada por autoridades de primer nivel',
        de: 'Veranstaltet und unterstützt von führenden Institutionen',
        it: 'Organizzata e sostenuta da autorità di primo piano'
      }),
      subtitle: t({
        zh: '由国家部委、北京市政府及全球权威传统医药机构共同指导、主办与支持',
        en: 'Jointly guided, hosted and supported by national ministries, the Beijing Municipal Government, and leading traditional-medicine organizations worldwide',
        fr: 'Sous l’égide des ministères nationaux, du gouvernement municipal de Pékin et des principales organisations mondiales de médecine traditionnelle',
        es: 'Bajo la guía de los ministerios nacionales, el Gobierno Municipal de Pekín y las principales organizaciones mundiales de medicina tradicional',
        de: 'Unter der Schirmherrschaft nationaler Ministerien, der Stadtregierung von Peking und führender Organisationen der traditionellen Medizin weltweit',
        it: 'Sotto l’egida dei ministeri nazionali, del Governo municipale di Pechino e delle principali organizzazioni mondiali di medicina tradizionale'
      }),
      g1: t({
        zh: '指导单位',
        en: 'Guiding Organizations',
        fr: 'Organismes de tutelle',
        es: 'Organismos rectores',
        de: 'Leitende Organisationen',
        it: 'Organismi guida'
      }),
      g2: t({
        zh: '联合主办单位',
        en: 'Co-Hosts',
        fr: 'Co-organisateurs principaux',
        es: 'Coanfitriones',
        de: 'Mitausrichter',
        it: 'Co-organizzatori principali'
      }),
      g3: t({
        zh: '协办单位',
        en: 'Co-organizers',
        fr: 'Partenaires associés',
        es: 'Colaboradores',
        de: 'Mitwirkende Organisationen',
        it: 'Collaboratori'
      }),
      g4: t({
        zh: '支持单位',
        en: 'Supporting Organizations',
        fr: 'Organismes de soutien',
        es: 'Organismos de apoyo',
        de: 'Unterstützende Organisationen',
        it: 'Organizzazioni di supporto'
      }),
      g5: t({
        zh: '学术支持单位',
        en: 'Academic Support',
        fr: 'Soutien académique',
        es: 'Apoyo académico',
        de: 'Wissenschaftliche Unterstützung',
        it: 'Supporto accademico'
      })
    },
    gallery: {
      title: t({
        zh: '往届回顾',
        en: 'Past Highlights',
        fr: 'Rétrospective des éditions',
        es: 'Retrospectiva de ediciones',
        de: 'Rückblick vergangener Ausgaben',
        it: 'Retrospettiva delle edizioni'
      }),
      subtitle: t({
        zh: '精彩瞬间见证规模与影响力——龙头企业、国际嘉宾与高端论坛齐聚一堂',
        en: 'Moments that capture the scale and influence — leading enterprises, international guests, and high-level forums gathered together',
        fr: 'Des moments qui illustrent l’ampleur et l’influence — entreprises de premier plan, invités internationaux et forums de haut niveau réunis',
        es: 'Momentos que reflejan la escala y la influencia: empresas líderes, invitados internacionales y foros de alto nivel reunidos',
        de: 'Momente, die Größe und Einfluss zeigen — führende Unternehmen, internationale Gäste und hochrangige Foren vereint',
        it: 'Momenti che raccontano la portata e l’influenza: aziende leader, ospiti internazionali e forum di alto livello riuniti'
      }),
      cap1: t({
        zh: '龙头企业品牌展示',
        en: 'Leading-Enterprise Showcase',
        fr: 'Vitrine des entreprises leaders',
        es: 'Vitrina de empresas líderes',
        de: 'Präsentation führender Unternehmen',
        it: 'Vetrina delle aziende leader'
      }),
      cap2: t({
        zh: '中医药文化参观',
        en: 'Cultural Heritage Visits',
        fr: 'Visites du patrimoine culturel',
        es: 'Visitas al patrimonio cultural',
        de: 'Besuche des Kulturerbes',
        it: 'Visite al patrimonio culturale'
      }),
      cap3: t({
        zh: '传统疗法现场体验',
        en: 'Traditional Therapy Experience',
        fr: 'Expérience des thérapies traditionnelles',
        es: 'Experiencia de terapias tradicionales',
        de: 'Erlebnis traditioneller Therapien',
        it: 'Esperienza delle terapie tradizionali'
      }),
      cap4: t({
        zh: '国际供需对接',
        en: 'Global Business Matchmaking',
        fr: 'Mise en relation d’affaires internationale',
        es: 'Emparejamiento comercial global',
        de: 'Internationales Business-Matchmaking',
        it: 'Matchmaking commerciale globale'
      }),
      cap5: t({
        zh: '高端学术论坛',
        en: 'High-Level Forums',
        fr: 'Forums de haut niveau',
        es: 'Foros de alto nivel',
        de: 'Hochrangige Foren',
        it: 'Forum di alto livello'
      }),
      cap6: t({
        zh: '展会现场盛况',
        en: 'On-Site Highlights',
        fr: 'Temps forts sur place',
        es: 'Lo más destacado in situ',
        de: 'Höhepunkte vor Ort',
        it: 'Momenti salienti in loco'
      })
    },
    contact: {
      title: t({
        zh: '联系我们',
        en: 'Contact Us',
        fr: 'Contactez-nous',
        es: 'Contáctenos',
        de: 'Kontaktieren Sie uns',
        it: 'Contattaci'
      }),
      subtitle: t({
        zh: '获取参展申报、观众预约及会议活动一手资讯',
        en: 'Get first-hand information on exhibition applications, visitor bookings, and conference events',
        fr: 'Obtenez des informations de première main sur les candidatures, les réservations et les événements',
        es: 'Obtenga información de primera mano sobre solicitudes, reservas y eventos del congreso',
        de: 'Erhalten Sie Informationen aus erster Hand über Bewerbungen, Reservierungen und Veranstaltungen',
        it: 'Ottieni informazioni di prima mano su candidature, prenotazioni ed eventi del congresso'
      }),
      c1Type: t({
        zh: '参展及赞助商业务咨询',
        en: 'Exhibition & Sponsorship Enquiries',
        fr: 'Informations exposants & sponsoring',
        es: 'Información expositores y patrocinio',
        de: 'Aussteller & Sponsoring Anfragen',
        it: 'Informazioni espositori e sponsorizzazione'
      }),
      c2Type: t({
        zh: '专业观众与考察团预约',
        en: 'Professional Visitor Enquiries',
        fr: 'Informations visiteurs professionnels',
        es: 'Información visitantes profesionales',
        de: 'Fachbesucher Anfragen',
        it: 'Informazioni visitatori professionali'
      }),
      c3Type: t({
        zh: '媒体宣传与会议合作咨询',
        en: 'Media & Conference Collaboration',
        fr: 'Médias & Collaboration conférence',
        es: 'Medios y Colaboración del Congreso',
        de: 'Medien & Konferenzkooperation',
        it: 'Media e Collaborazione della Conferenza'
      }),
      nameZhang: t({
        zh: '张 哲 (女士)',
        en: 'Ms. Zhang Zhe',
        fr: 'Mme Zhang Zhe',
        es: 'Sra. Zhang Zhe',
        de: 'Frau Zhang Zhe',
        it: 'Sra. Zhang Zhe'
      }),
      nameKang: t({
        zh: '康 正 (先生)',
        en: 'Mr. Kang Zheng',
        fr: 'M. Kang Zheng',
        es: 'Sr. Kang Zheng',
        de: 'Herr Kang Zheng',
        it: 'Sr. Kang Zheng'
      }),
      nameFu: t({
        zh: '付云浩 (先生)',
        en: 'Mr. Fu Yunhao',
        fr: 'M. Fu Yunhao',
        es: 'Sr. Fu Yunhao',
        de: 'Herr Fu Yunhao',
        it: 'Sr. Fu Yunhao'
      }),
      copyPhone: t({
        zh: '点击复制电话',
        en: 'Click to copy phone number',
        fr: 'Cliquer pour copier le numéro',
        es: 'Haga clic para copiar el número',
        de: 'Klicken zum Kopieren',
        it: 'Clicca per copiare il numero'
      }),
      copied: t({
        zh: '已复制电话号码到剪贴板！',
        en: 'Phone number copied to clipboard!',
        fr: 'Numéro de téléphone copié dans le presse-papiers !',
        es: '¡Número de teléfono copiado al portapapeles!',
        de: 'Telefonnummer in die Zwischenablage kopiert!',
        it: 'Numero di telefono copiato negli appunti!'
      }),
      wechatTitle: t({
        zh: '官方微信公众平台',
        en: 'Official WeChat Account',
        fr: 'Compte WeChat officiel',
        es: 'Cuenta oficial de WeChat',
        de: 'Offizieller WeChat-Account',
        it: 'Account WeChat ufficiale'
      }),
      wechatName: t({
        zh: '请关注微信公众号“医健新视界”',
        en: 'Follow "Healthcare New Horizon" (医健新视界)',
        fr: 'Suivre « Healthcare New Horizon » (医健新视界)',
        es: 'Siga a "Healthcare New Horizon" (医健新视界)',
        de: 'Folgen Sie „Healthcare New Horizon“ (医健新视界)',
        it: 'Segui "Healthcare New Horizon" (医健新视界)'
      })
    },
    countdown: {
      label: t({
        zh: '距开幕',
        en: 'Countdown to opening',
        fr: 'Compte à rebours',
        es: 'Cuenta atrás',
        de: 'Countdown bis zur Eröffnung',
        it: 'Conto alla rovescia'
      }),
      days: t({
        zh: '天',
        en: 'Days',
        fr: 'Jours',
        es: 'Días',
        de: 'Tage',
        it: 'Giorni'
      }),
      hours: t({
        zh: '时',
        en: 'Hrs',
        fr: 'Hr',
        es: 'Hr',
        de: 'Std',
        it: 'Ore'
      }),
      minutes: t({
        zh: '分',
        en: 'Min',
        fr: 'Min',
        es: 'Min',
        de: 'Min',
        it: 'Min'
      }),
      seconds: t({
        zh: '秒',
        en: 'Sec',
        fr: 'Sec',
        es: 'Seg',
        de: 'Sek',
        it: 'Sec'
      }),
      live: t({
        zh: '展会进行中',
        en: 'The exhibition is now open',
        fr: 'L\'exposition est ouverte',
        es: 'La exposición está abierta',
        de: 'Die Messe ist jetzt eröffnet',
        it: 'L\'esposizione è ora aperta'
      }),
      aria: t({
        zh: '距展会开幕倒计时',
        en: 'Countdown to the exhibition opening',
        fr: 'Compte à rebours avant l\'ouverture de l\'exposition',
        es: 'Cuenta atrás hasta la apertura de la exposición',
        de: 'Countdown bis zur Eröffnung der Messe',
        it: 'Conto alla rovescia fino all\'apertura dell\'esposizione'
      })
    }
  }
} satisfies Dictionary;

export default exhibitionContent;
