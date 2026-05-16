import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      // Onboarding
      haveYouBeenInvited: 'Have you been invited?',
      typeInCode: 'Type in your invitational code',
      receivedCode: 'You have received an 8-digit code',
      enterCode: 'Enter code',
      continue: 'Continue',
      invalidCode: 'Invalid or already used code',
      validatingCode: 'Validating...',

      // Onboarding slides
      slide1Title: 'Experiences',
      slide1Subtitle: 'Experiences beyond normal',
      slide2Title: 'Your personal concierge',
      slide2Subtitle: 'Everything you need, whenever you need it',
      slide3Title: 'Available 24/7',
      slide3Subtitle: 'We never sleep, so you can',

      // Categories
      wellness: 'Wellness',
      foodAndBeverages: 'Food and Beverages',
      experiences: 'Experiences',
      delivery: 'Delivery',
      vip: 'VIP',
      orders: 'Orders',
      transport: 'Transport',
      activities: 'Activities',

      // Services
      massage: 'Massage',
      beauty: 'Beauty',
      privateChef: 'Private Chef',
      alcohol: 'Alcohol',
      snacks: 'Snacks',
      food: 'Food',
      taxi: 'Taxi',
      chauffeur: 'Chauffeur',
      golf: 'Golf',
      yacht: 'Yacht',

      // Actions
      explore: 'Explore',
      bookNow: 'Book now',
      willArriveIn: 'Will arrive in',
      minutes: 'minutes',

      // AI Assistant
      askAssistant: 'Ask your assistant...',
      howCanIHelp: 'How can I help you today? I can book massages, arrange transport, plan experiences and much more.',

      // Navigation
      navDelivery: 'Delivery',
      navExperiences: 'Experiences',
      navVIP: 'VIP',
      navOrders: 'Orders',
      navAssistant: 'Assistant',

      // VIP
      vipAccess: 'VIP Access',
      inviteCredits: 'Invite Credits',
      inviteAFriend: 'Invite a friend',
      purchaseInvites: 'Purchase invites',
      yourInviteCode: 'Your invite code',
      invitesRemaining: 'invites remaining',
      purchaseMore: 'Purchase more invites',

      // Orders
      activeOrders: 'Active Orders',
      pastOrders: 'Past Orders',
      noActiveOrders: 'No active orders',
      noPastOrders: 'No past orders yet',

      // Experiences filter
      all: 'All',
      sport: 'Sport',
      gambling: 'Gambling',
      extreme: 'Extreme',

      // Location
      location: 'Casa Blanca',
    }
  },
  da: {
    translation: {
      haveYouBeenInvited: 'Er du blevet inviteret?',
      typeInCode: 'Indtast din invitationskode',
      receivedCode: 'Du har modtaget en 8-cifret kode',
      enterCode: 'Indtast kode',
      continue: 'Fortsæt',
      invalidCode: 'Ugyldig eller allerede brugt kode',
      validatingCode: 'Validerer...',

      slide1Title: 'Oplevelser',
      slide1Subtitle: 'Oplevelser ud over det normale',
      slide2Title: 'Din personlige concierge',
      slide2Subtitle: 'Alt hvad du har brug for, når du har brug for det',
      slide3Title: 'Tilgængelig 24/7',
      slide3Subtitle: 'Vi sover aldrig, så du kan',

      wellness: 'Wellness',
      foodAndBeverages: 'Mad og drikke',
      experiences: 'Oplevelser',
      delivery: 'Levering',
      vip: 'VIP',
      orders: 'Ordrer',
      transport: 'Transport',
      activities: 'Aktiviteter',

      massage: 'Massage',
      beauty: 'Skønhed',
      privateChef: 'Privat kok',
      alcohol: 'Alkohol',
      snacks: 'Snacks',
      food: 'Mad',
      taxi: 'Taxa',
      chauffeur: 'Chauffør',
      golf: 'Golf',
      yacht: 'Yacht',

      explore: 'Udforsk',
      bookNow: 'Book nu',
      willArriveIn: 'Ankommer om',
      minutes: 'minutter',

      askAssistant: 'Spørg din assistent...',
      howCanIHelp: 'Hvordan kan jeg hjælpe dig i dag? Jeg kan booke massager, arrangere transport, planlægge oplevelser og meget mere.',

      navDelivery: 'Levering',
      navExperiences: 'Oplevelser',
      navVIP: 'VIP',
      navOrders: 'Ordrer',
      navAssistant: 'Assistent',

      vipAccess: 'VIP Adgang',
      inviteCredits: 'Invitationskreditter',
      inviteAFriend: 'Inviter en ven',
      purchaseInvites: 'Køb invitationer',
      yourInviteCode: 'Din invitationskode',
      invitesRemaining: 'invitationer tilbage',
      purchaseMore: 'Køb flere invitationer',

      activeOrders: 'Aktive ordrer',
      pastOrders: 'Tidligere ordrer',
      noActiveOrders: 'Ingen aktive ordrer',
      noPastOrders: 'Ingen tidligere ordrer',

      all: 'Alle',
      sport: 'Sport',
      gambling: 'Spil',
      extreme: 'Ekstremt',

      location: 'Casa Blanca',
    }
  },
  no: {
    translation: {
      haveYouBeenInvited: 'Har du blitt invitert?',
      typeInCode: 'Skriv inn invitasjonskoden din',
      receivedCode: 'Du har mottatt en 8-sifret kode',
      enterCode: 'Skriv inn kode',
      continue: 'Fortsett',
      invalidCode: 'Ugyldig eller allerede brukt kode',
      validatingCode: 'Validerer...',

      slide1Title: 'Opplevelser',
      slide1Subtitle: 'Opplevelser utover det normale',
      slide2Title: 'Din personlige concierge',
      slide2Subtitle: 'Alt du trenger, når du trenger det',
      slide3Title: 'Tilgjengelig 24/7',
      slide3Subtitle: 'Vi sover aldri, så du kan',

      wellness: 'Velvære',
      foodAndBeverages: 'Mat og drikke',
      experiences: 'Opplevelser',
      delivery: 'Levering',
      vip: 'VIP',
      orders: 'Bestillinger',
      transport: 'Transport',
      activities: 'Aktiviteter',

      massage: 'Massasje',
      beauty: 'Skjønnhet',
      privateChef: 'Privat kokk',
      alcohol: 'Alkohol',
      snacks: 'Snacks',
      food: 'Mat',
      taxi: 'Taxi',
      chauffeur: 'Sjåfør',
      golf: 'Golf',
      yacht: 'Yacht',

      explore: 'Utforsk',
      bookNow: 'Bestill nå',
      willArriveIn: 'Ankommer om',
      minutes: 'minutter',

      askAssistant: 'Spør din assistent...',
      howCanIHelp: 'Hvordan kan jeg hjelpe deg i dag? Jeg kan bestille massasjer, arrangere transport, planlegge opplevelser og mye mer.',

      navDelivery: 'Levering',
      navExperiences: 'Opplevelser',
      navVIP: 'VIP',
      navOrders: 'Bestillinger',
      navAssistant: 'Assistent',

      vipAccess: 'VIP Tilgang',
      inviteCredits: 'Invitasjonskreditter',
      inviteAFriend: 'Inviter en venn',
      purchaseInvites: 'Kjøp invitasjoner',
      yourInviteCode: 'Din invitasjonskode',
      invitesRemaining: 'invitasjoner igjen',
      purchaseMore: 'Kjøp flere invitasjoner',

      activeOrders: 'Aktive bestillinger',
      pastOrders: 'Tidligere bestillinger',
      noActiveOrders: 'Ingen aktive bestillinger',
      noPastOrders: 'Ingen tidligere bestillinger',

      all: 'Alle',
      sport: 'Sport',
      gambling: 'Gambling',
      extreme: 'Ekstremt',

      location: 'Casa Blanca',
    }
  },
  es: {
    translation: {
      haveYouBeenInvited: '¿Has sido invitado?',
      typeInCode: 'Escribe tu código de invitación',
      receivedCode: 'Has recibido un código de 8 dígitos',
      enterCode: 'Introducir código',
      continue: 'Continuar',
      invalidCode: 'Código inválido o ya utilizado',
      validatingCode: 'Validando...',

      slide1Title: 'Experiencias',
      slide1Subtitle: 'Experiencias más allá de lo normal',
      slide2Title: 'Tu concierge personal',
      slide2Subtitle: 'Todo lo que necesitas, cuando lo necesitas',
      slide3Title: 'Disponible 24/7',
      slide3Subtitle: 'Nunca dormimos, para que tú puedas',

      wellness: 'Bienestar',
      foodAndBeverages: 'Comida y bebidas',
      experiences: 'Experiencias',
      delivery: 'Entrega',
      vip: 'VIP',
      orders: 'Pedidos',
      transport: 'Transporte',
      activities: 'Actividades',

      massage: 'Masaje',
      beauty: 'Belleza',
      privateChef: 'Chef privado',
      alcohol: 'Alcohol',
      snacks: 'Snacks',
      food: 'Comida',
      taxi: 'Taxi',
      chauffeur: 'Chófer',
      golf: 'Golf',
      yacht: 'Yate',

      explore: 'Explorar',
      bookNow: 'Reservar ahora',
      willArriveIn: 'Llegará en',
      minutes: 'minutos',

      askAssistant: 'Pregunta a tu asistente...',
      howCanIHelp: 'Cómo puedo ayudarte hoy? Puedo reservar masajes, organizar transporte, planificar experiencias y mucho más.',

      navDelivery: 'Entrega',
      navExperiences: 'Experiencias',
      navVIP: 'VIP',
      navOrders: 'Pedidos',
      navAssistant: 'Asistente',

      vipAccess: 'Acceso VIP',
      inviteCredits: 'Créditos de invitación',
      inviteAFriend: 'Invitar a un amigo',
      purchaseInvites: 'Comprar invitaciones',
      yourInviteCode: 'Tu código de invitación',
      invitesRemaining: 'invitaciones restantes',
      purchaseMore: 'Comprar más invitaciones',

      activeOrders: 'Pedidos activos',
      pastOrders: 'Pedidos anteriores',
      noActiveOrders: 'Sin pedidos activos',
      noPastOrders: 'Sin pedidos anteriores',

      all: 'Todos',
      sport: 'Deporte',
      gambling: 'Juego',
      extreme: 'Extremo',

      location: 'Casa Blanca',
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
