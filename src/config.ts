export type OverlayPosition = {
  x: number;
  y: number;
  width: number;
};

export type Section = {
  id: string;
  label: string;
  type: "video" | "gallery" | "gift" | "rsvp";
  video?: string;
  background?: string;
  overlay?: "countdown" | "maps";
  overlayPosition?: OverlayPosition;
  aspectRatio?: number;
  mapsUrl?: string;
  mapsButtonText?: string;
};

export type BankAccount = {
  bank: string;
  number: string;
  name: string;
};

export type NavigationIcon =
  | "home"
  | "couple"
  | "event"
  | "location"
  | "gallery"
  | "gift"
  | "rsvp";

export type NavigationItem = {
  id: string;
  label: string;
  icon: NavigationIcon;
};

export const wedding = {
  couple: "Amin & Tia",

  date: "Minggu, 20 Desember 2026",

  target: "2026-12-20T09:00:00+07:00",

  background: "/assets/images/background.jpeg",

  cover: "/assets/images/share-cover.jpeg",

  bride: {
    nickname: "Tia",

    name: "Setia Nur Reformasinta",

    parents:
      "Bapak Joni Sofya (Alm.) & Ibu Mintaria Sipayung",

    description: "Putri ketiga",
  },

  groom: {
    nickname: "Amin",

    name: "Amin Rusyadi",

    parents:
      "Bapak Parjan Suwardi & Ibu Sawalni",

    description: "Putra kedua",
  },

  theme: {
    primary: "#39291E",
    secondary: "#614A37",
    background: "#39291E",
    text: "#F6F1E6",
    accent: "#B9A17B",
    active: "#E9D4B2",
    border: "#A88B66",
    inputBackground: "#F6F1E6",
    inputText: "#39291E",
    navigation: "#39291E",
    navigationText: "#F6F1E6",
    button: "#614A37",
    buttonText: "#F6F1E6",
    maxWidth: "480px",
  },

  opening: {
    enabled: true,

    video: "/assets/videos/IMG_01.mp4",

    aspectRatio: 9 / 16,

    guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",

    defaultGuest: "Tamu Undangan",

    buttonText: "Buka Undangan",

    position: {
      x: 50,
      y: 85,
      width: 90,
    },
  },

  music: {
    enabled: true,

    src: "/assets/audio/kita-lewati-berdua.mp3",

    title: "Kita Lewati Berdua - Overnight",

    volume: 0.7,

    startAt: 0,

    loop: true,
  },

  event: {
    akad: {
      date: "Minggu, 20 Desember 2026",

      time: "09.00 WIB",

      venue: "Masjid Darussalam Mulya Asri",

      address:
        "Mulya Asri RT 004/RW 001, Kecamatan Tulang Bawang Tengah, Kabupaten Tulang Bawang Barat.",

      mapsUrl:
        "https://maps.google.com/?q=-4.618875,105.155891",
    },

    reception: {
      date: "Minggu, 20 Desember 2026",

      time: "11.00 WIB - Selesai",

      venue: "Astra Unggas Jaya",

      address:
        "Astra Ksetra RT 001/RW 002, Kecamatan Menggala, Kabupaten Tulang Bawang.",

      mapsUrl:
        "https://maps.google.com/?q=-4.627207,105.217255",
    },
  },

  sections: [
    {
      id: "home",
      label: "Home",
      type: "video",
      video: "/assets/videos/IMG_01.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "quote",
      label: "Wedding Quote",
      type: "video",
      video: "/assets/videos/IMG_02.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "couple",
      label: "Bride & Groom",
      type: "video",
      video: "/assets/videos/IMG_03.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "event",
      label: "Save the Date",
      type: "video",
      video: "/assets/videos/IMG_04.mp4",
      aspectRatio: 9 / 16,

      overlay: "countdown",

      overlayPosition: {
        x: 50,
        y: 88,
        width: 70,
      },
    },
    {
      id: "location",
      label: "Lokasi Akad Nikah",
      type: "video",
      video: "/assets/videos/IMG_05.mp4",
      aspectRatio: 9 / 16,

      overlay: "maps",

      mapsUrl:
        "https://maps.google.com/?q=-4.618875,105.155891",

      mapsButtonText: "Lokasi Akad",

      overlayPosition: {
        x: 50,
        y: 83,
        width: 48,
      },
    },
    {
      id: "location-reception",
      label: "Lokasi Resepsi",
      type: "video",
      video: "/assets/videos/IMG_06.mp4",
      aspectRatio: 9 / 16,

      overlay: "maps",

      mapsUrl:
        "https://maps.google.com/?q=-4.627207,105.217255",

      mapsButtonText: "Lokasi Resepsi",

      overlayPosition: {
        x: 50,
        y: 83,
        width: 48,
      },
    },
    {
      id: "gallery",
      label: "Our Moments",
      type: "gallery",
    },
    {
      id: "gift",
      label: "Wedding Gift",
      type: "gift",
    },
    {
      id: "rsvp",
      label: "RSVP",
      type: "rsvp",
    },
    {
      id: "closing",
      label: "Closing",
      type: "video",
      video: "/assets/videos/IMG_07.mp4",
      aspectRatio: 9 / 16,
    },
  ] as Section[],

  navigation: {
    enabled: true,

    items: [
      {
        id: "home",
        label: "Home",
        icon: "home",
      },
      {
        id: "couple",
        label: "Couple",
        icon: "couple",
      },
      {
        id: "event",
        label: "Event",
        icon: "event",
      },
      {
        id: "location",
        label: "Map",
        icon: "location",
      },
      {
        id: "gallery",
        label: "Gallery",
        icon: "gallery",
      },
      {
        id: "gift",
        label: "Gift",
        icon: "gift",
      },
      {
        id: "rsvp",
        label: "RSVP",
        icon: "rsvp",
      },
    ] as NavigationItem[],

    aliases: {
      quote: "home",

      "location-reception": "location",

      closing: "rsvp",
    } as Record<string, string>,
  },

  gallery: [
    "/assets/images/gallery/gallery-01.jpeg",
  ] as string[],

  accounts: [
    {
      bank: "BRI",

      number: "674401013704530",

      name: "Amin Rusyadi",
    },
    {
      bank: "SeaBank",

      number: "901807398325",

      name: "Amin Rusyadi",
    },
  ] as BankAccount[],

  gift: {
    title: "Wedding Gift",

    description:
      "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

    // Alamat pengiriman kado
    address:
      "Astra Ksetra, RT 001/RW 002, Kecamatan Menggala, Kabupaten Tulang Bawang.",

    // Aktifkan alamat pengiriman kado
    showAddress: true,

    defaultExpanded: false,
  },

  rsvp: {
    enabled: true,

    apiUrl: "https://script.google.com/macros/s/AKfycbxQ-9XVox_6yUhy0SK06-pQQY5T6Eke2Efexkm0TuWiVW6-ohZrevV0dJjnN34p0em1FQ/exec",

    title: "Konfirmasi Kehadiran dan Ucapan Doa",

    wishesTitle: "Ucapan Tamu",

    maxGuests: 5,

    submitText: "Kirim",
  },
};