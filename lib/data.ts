export const clinicInfo = {
  name: 'Life Care Homeopathy',
  doctor: {
    name: 'Dr. K. Anuradha',
    title: 'MD (Homeopathy)',
    degree: 'Bachelor\'s in Homeopathy - NTR University | Master\'s in Homeopathy - Rajiv Gandhi University',
    specialization: 'Constitutional Homeopathy & Holistic Wellness',
    experience: '16 years',
    patientsServed: '10,000+',
    clinicEstablished: '2020',
    honors: "Felicitated on Women's Day for women's health & nutrition awareness campaigns and free community health camps",
    expertise: [
      'Online consultations',
      'Corporate wellness programs',
      'Fertility treatments',
      'Chronic disease management',
      'Women\'s health'
    ]
  },
  contact: {
    phone: '+91 9392346967',
    whatsapp: 'https://wa.me/919392346967',
    address: 'D.No. 258, Lingeswara Nagar, Bairagi Pattedha, Tirupati, Andhra Pradesh',
    mapUrl: 'https://maps.google.com/?q=D.No.+258,+Lingeswara+Nagar,+Bairagi+Pattedha,+Tirupati'
  },
  social: {
    youtube: 'https://www.youtube.com/@drlifecarehomeopathy4305',
    youtubeVideo: 'https://youtu.be/QGHbvPgSnMo',
    instagram: 'https://www.instagram.com/dr_lifecarehomeopathy/',
    facebook: 'https://www.facebook.com/drlifecarehomeopathy/'
  }
}

export const treatments = [
  {
    id: 'insomnia',
    name: 'Insomnia',
    category: 'Mind & Sleep',
    icon: 'moon',
    description: 'Restorative sleep & stress-induced sleeplessness',
    symptoms: ['Difficulty falling asleep', 'Frequent waking at night', 'Non-restorative sleep', 'Daytime fatigue', 'Stress-related sleep issues'],
    homeopathyHelps: 'Homeopathy addresses the root causes of insomnia including stress, anxiety, and hormonal imbalances. Constitutional remedies help restore natural sleep patterns without dependency or side effects.',
    color: 'from-indigo-50 to-purple-50'
  },
  {
    id: 'vitiligo',
    name: 'Vitiligo',
    category: 'Skin & Hair',
    icon: 'hand',
    description: 'Long-term constitutional skin pigmentation care',
    symptoms: ['White patches on skin', 'Loss of skin color', 'Premature graying of hair', 'Color loss in mouth tissues', 'Spreading patches'],
    homeopathyHelps: 'Constitutional homeopathic treatment works deeply to stimulate melanin production and address autoimmune triggers. Treatment is gradual but aims for lasting improvement and preventing spread.',
    color: 'from-rose-50 to-pink-50'
  },
  {
    id: 'trigeminal-neuralgia',
    name: 'Trigeminal Neuralgia',
    category: 'Nerves & Pain',
    icon: 'zap',
    description: 'Targeted nerve-pain relief without harsh side effects',
    symptoms: ['Sharp facial pain', 'Electric shock-like sensations', 'Pain triggered by touch', 'Pain in jaw, cheek, or teeth', 'Episodes of severe pain'],
    homeopathyHelps: 'Homeopathic remedies provide effective pain relief without numbing side effects. Treatment focuses on nerve health, reducing inflammation, and preventing future episodes naturally.',
    color: 'from-red-50 to-orange-50'
  },
  {
    id: 'hypothyroidism',
    name: 'Underactive Thyroid (Hypothyroidism)',
    category: 'Hormonal & Lifestyle',
    icon: 'activity',
    description: 'Holistic hormonal & dietary balance',
    symptoms: ['Unexplained weight gain', 'Persistent fatigue', 'Cold sensitivity', 'Dry skin and hair', 'Depression or mood changes', 'Irregular periods'],
    homeopathyHelps: 'Homeopathy stimulates optimal thyroid function naturally. Combined with personalized diet guidance, treatment helps normalize TSH levels, boost energy, and restore metabolic balance without lifelong dependency.',
    color: 'from-teal-50 to-cyan-50'
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    category: 'Skin & Hair',
    icon: 'droplet',
    description: 'Root-cause autoimmune skin flare management',
    symptoms: ['Red patches with silvery scales', 'Itching and burning', 'Dry cracked skin', 'Thickened or ridged nails', 'Joint pain and stiffness'],
    homeopathyHelps: 'Constitutional treatment addresses immune dysregulation at its source. Homeopathy reduces flare frequency, heals skin lesions, and improves quality of life without steroid dependency.',
    color: 'from-amber-50 to-yellow-50'
  },
  {
    id: 'asthma',
    name: 'Asthma',
    category: 'Nerves & Pain',
    icon: 'wind',
    description: 'Respiratory immunity & allergy sensitivity care',
    symptoms: ['Shortness of breath', 'Wheezing and chest tightness', 'Coughing (especially at night)', 'Difficulty breathing with exercise', 'Allergy-triggered attacks'],
    homeopathyHelps: 'Homeopathic treatment strengthens respiratory immunity and reduces hypersensitivity to triggers. Gradual reduction in inhaler dependency and improved lung function are common outcomes.',
    color: 'from-sky-50 to-blue-50'
  },
  {
    id: 'cervical-spondylitis',
    name: 'Cervical Spondylitis',
    category: 'Nerves & Pain',
    icon: 'move',
    description: 'Neck stiffness, nerve compression & posture recovery',
    symptoms: ['Neck pain and stiffness', 'Radiating arm pain', 'Numbness or tingling', 'Headaches', 'Loss of balance', 'Muscle weakness'],
    homeopathyHelps: 'Homeopathy reduces inflammation, relieves nerve compression, and improves joint mobility. Combined with posture guidance, treatment offers lasting relief without invasive procedures.',
    color: 'from-violet-50 to-purple-50'
  },
  {
    id: 'anxiety-neurosis',
    name: 'Anxiety Neurosis',
    category: 'Mind & Sleep',
    icon: 'heart',
    description: 'Gentle emotional & nervous system stabilization',
    symptoms: ['Constant worry', 'Panic attacks', 'Restlessness', 'Difficulty concentrating', 'Physical tension', 'Sleep disturbances', 'Palpitations'],
    homeopathyHelps: 'Constitutional remedies gently calm the nervous system and restore emotional balance. Treatment addresses anxiety at its root without sedation or addiction, promoting lasting resilience.',
    color: 'from-emerald-50 to-green-50'
  }
]

export const testimonials = [
  {
    id: 1,
    name: 'Yoshitha Reddy',
    initials: 'YR',
    condition: 'Wellness',
    rating: 5,
    text: "Dr. Anuradha is incredible. Not only has she taken care of my health, but also she is lovely to speak with at every appointment. It's rare to find a doctor who personally care for a patient. Thank you so much for your support as well as your encouragement to help me get to the best times in my life.",
    color: 'from-healing-sage to-healing-light'
  },
  {
    id: 2,
    name: 'Shaik Shajida',
    initials: 'SS',
    condition: 'Thyroid',
    rating: 5,
    text: "I am taking treatment for thyroid and I am getting rid of those thyroid issues. Not only treatment wise but also Dr. Anuradha mam clearly explains about what to include in our diet and takes a lot of time to explain anything clearly. Thank you so much mam.",
    color: 'from-teal-100 to-cyan-100'
  },
  {
    id: 3,
    name: 'Chennuri Thanmay',
    initials: 'CT',
    condition: 'Sinus',
    rating: 5,
    text: "Life care is a place where we get complete solution for sinuses. I was suffering for so many years and I have visited so many hospitals but I didn't get any betterment. But I have visited life care, Dr. Anu mam gave me best medicine. Now my health is super good. Anu mam takes care about every problem. Thank you Dr. Anu mam.",
    color: 'from-sky-100 to-blue-100'
  },
  {
    id: 4,
    name: 'Lavanyakumar Nanabala',
    initials: 'LN',
    condition: 'Cholesterol',
    rating: 5,
    text: "My cholesterol levels have been marginally high despite a regular fitness routine and diet. Reached out to Dr. Anuradha. She asked me to get some simple tests done. Based on the reports, she prescribed a couple of homeo tablets. Cholesterol levels came down to normal levels in 3 months time. She is a doctor with common sense and professional expertise, which is a rare trait. Would strongly recommend her treatment for any lifestyle issues.",
    color: 'from-amber-100 to-yellow-100'
  }
]

export const faqs = [
  {
    question: 'Are homeopathic remedies safe for children and elderly?',
    answer: 'Yes, homeopathic medicines are extremely safe for all age groups including infants, pregnant women, and elderly patients. They are non-toxic, have no side effects, and do not interact with other medications.'
  },
  {
    question: 'How long does it take to see results for chronic conditions?',
    answer: 'Chronic conditions require patience as homeopathy works at the root level. Most patients notice improvements within 2-3 months, though complete recovery timelines vary based on condition severity and individual response. Acute conditions often respond faster.'
  },
  {
    question: 'Do you provide personalized diet plans?',
    answer: 'Yes, Dr. Anuradha provides detailed dietary guidance tailored to your specific condition. She takes time to explain what to include and avoid in your diet to support your healing journey and optimize treatment outcomes.'
  },
  {
    question: 'Can I continue my existing medications while taking homeopathy?',
    answer: 'Yes, homeopathic treatment can be safely combined with conventional medicines. Dr. Anuradha works collaboratively, and in many cases, patients are able to gradually reduce dependency on other medications under proper guidance.'
  },
  {
    question: 'Do you offer online consultations?',
    answer: 'Yes, we offer both in-clinic visits at our Tirupati location and online consultations for patients who cannot visit in person. You can book your preferred consultation mode through WhatsApp or by calling us.'
  },
  {
    question: 'What diagnostic tests are needed before starting treatment?',
    answer: 'Dr. Anuradha recommends simple, relevant diagnostic tests based on your condition to establish baseline health parameters. This helps in creating an accurate treatment plan and monitoring progress effectively.'
  }
]

export const categories = [
  { id: 'all', name: 'All Conditions', count: 8 },
  { id: 'skin', name: 'Skin & Hair', count: 2 },
  { id: 'nerves', name: 'Nerves & Pain', count: 3 },
  { id: 'hormonal', name: 'Hormonal & Lifestyle', count: 1 },
  { id: 'mind', name: 'Mind & Sleep', count: 2 }
]
