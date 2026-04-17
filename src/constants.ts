import { Workout, Achievement, Post } from './types';

export const WORKOUTS: Workout[] = [
  {
    id: '1',
    title: 'Alpha Hypertrophy',
    category: 'Strength',
    level: 'Expert',
    duration: '55 MIN',
    calories: '480',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkaXMnkSjgAvfnESKxL4XiwWLDFljKLpcJr--TONzrbBEB6qxPCF0JExJxB4_v1MmHdItQPESkmybVhlTDmZiOuo3NKhGALQ__Gf4-HkmqMhFpyzYlpB1Nqfh2cZMdWQiSo77DIiRqAHPxQNgwiOgwufmh7Cm8HBvEqsQ2Ivx0-Rf-T5_6OibEohgrnjB0AUB4t2zUQOT1SnxximQn02TZ6Gf6HH3540dGLJ7n82SZGr8_kn4sWSzCf72mDJigq6FsZOk6luJjc3Q',
    description: 'Intense hypertrophy training for maximum muscle growth.',
    isFeatured: true
  },
  {
    id: '2',
    title: 'Neon Velocity',
    category: 'Cardio',
    level: 'Intermediate',
    duration: '30 MIN',
    calories: '350',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxJxrchOyiXzsk6S7JNpbrBFvUKGvob75qdB0LAEpJ9NYZfmUtDr4DfHBQ1RGz0b7jDNm0IA6WtP8_aqDK9n1dG13gJmpGV4ndS6E_fu3F3eapR_eX09reu63cATUQHn3TQ-LcUG_MQNvZInhORFGGizfWEvXxW4sTGijHDQ_gKW08iqICRo1Ky6XZ6t4_kphENrNOdcig-gfLURYOy8l-e3rVk-OWs8ho_e8Kssxt_2Xibz4aJoBh0jrCKsd0mWOlBQfIAxK3mzI'
  },
  {
    id: '3',
    title: 'Zen Kinetic',
    category: 'Yoga',
    level: 'Beginner',
    duration: '45 MIN',
    calories: '120',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxDSU9YK6bdUj1ZUWsnK4y-Slr2Od55yHdkUMnaS-pm3OuFuVzMPHDbQGouYk8GWSh0fQqbcXkDctSM6VEmhfqUTGX1J0ude_bcRmdXbkXHCR_S6CqK5QnKsez2dbRh7NcSosq2Vf0LZcow5PNuvYNz-2VGtplYjKAURBWGqHmBigOP8pBFAeTe3YUnO7sGgLgAMwMDGM99ZkDd47mH3wzxYstDkzVMI5xzVtBDLSbHq0wl9HZRlYmykj_gfxuwAgX55mtInBnIUs'
  },
  {
    id: '4',
    title: 'Pulse Breaker',
    category: 'HIIT',
    level: 'Expert',
    duration: '20 MIN',
    calories: '450',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT4uYDxjKLUX3ypfrUIK6tXqGJ9glF831dJ8G9xyN5brvlHy0l-5utkkK7_NudMAhfQOvKHFiukpgcZkyU6Wr4Yjez_eRlpazK_uWEMtCqcBFzq9E7G-e4gD-sSXKLM1IUJWKsN-ZTKc_AF8xnP4Ub7PyB7vhkudKtAwx2ArT_ML9WeeZvPLE_kcTWr-miK2WAVXfzBTr03Z9q2zK9YgrN9okY0v4-U9enHOwzoEAj1jEaz2Sxl-4Ttt9Kb_EFZ7nNSdZQ2uGxCUM',
    description: 'Maximum intensity interval training designed to push your VO2 max to the absolute limit.'
  }
];

export const RECOMMENDED: Workout[] = [
  {
    id: '5',
    title: 'Core Shred 2.0',
    category: 'Abs',
    level: 'Intermediate',
    duration: '15m',
    calories: '150',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTQ5ahLp6J6Bn7uXfuHI00-Zt-YOUlUUbC87y2JwPbwm3XUKuV9dL9VX9C56FYCXzYORe50tWCnZl39KI4LWln97Go61Eu1DD1qB2BZj1EugDUwLwr0aBLe4A5Hr4qd1fQKZsrAcxXi9k5rB6uznJ-wTzu_1qDcxAMqWHOyxJcj6tkUakEV4xlBo_jTA3nGm55xPTJpw6dRyCGV_PfokiM0ubSO2npk3w-VXB0gWtexZeAcpy6sLeVg6d3kM_ZIkD-jD3gbLOxKKE'
  },
  {
    id: '6',
    title: 'Quad Dominance',
    category: 'Legs',
    level: 'Advanced',
    duration: '40m',
    calories: '380',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBcpM0OSn1cvrPBqZmSpuBGERtYbyijsfP_zIgTKSzEfeBeOZ7uxPW5dmHZRUlkKjk_8nK2nSXZetB7J3AcVCliHK5Qp1I24TWO8f2f63FRGBlOJm-ypWiAIoZvLBF1WpfAPLniddCa9xVyOt6Z6jyKyEEouLHbneE4Oq3F5tAy7zqECtpr3EI9GMIKSj-ay6VP2WGWfzGU61-ZKuZfupccNisebSF9GEhLVtGfaUGDAShCQojXtdFg3n2enmX_ILtgb4VUhB7yIE'
  },
  {
    id: '7',
    title: 'Flexibility Flow',
    category: 'Stretching',
    level: 'Beginner',
    duration: '20m',
    calories: '80',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4wGGDMADopa1fjaqXD0AjcVPw0ckvjKxRh1C-JlH3wOtqosG8Xi68qYo3fer1971nMEY-1vsk1oEgluZac9J2OTn5IQldpwdLd_JbAlOCm37fs0B7i1eEjEz7y_GEf4rZ_PZwqrPb44tgXYWhfMZ4EJt52ZuDK-kUlqnmTqv5Zu2EAZo6WFHF39jBj5M7NidTBssHp2C6MByUd5SdjRWQagxJ6aoF8l6LxdAOfkTFbWbpc5-sSC5XpPDQ8uzEFO9j5ABjw9GVTaY'
  },
  {
    id: '8',
    title: 'Back & Wings',
    category: 'Upper Body',
    level: 'Expert',
    duration: '45m',
    calories: '420',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuYC7oSs9dLiRXsI6YB5pn4-H9gnxMnNgOctSBRB8zNr2WgSpXjx9eWarhrRDxqNBWIZvJ6R9cj8K3NPVWb6s1daZ1rBlFkyDHFJ5cfsrT_Non70kYb2uLGgo1azk8f1UDWI4ojTfDUbiYFtDl6k9zPiMACCsWiG6xtPXNJ_if0nih8y-U0rymoDBgMSny2wSsgVWfyphSJ_FGQCci7mCTn6MiYePCPYxZ2R0vqN64r_hXdedS65UrlxfsCtpI4j9SxOMfay8-F78'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'Speed King', description: 'Hit 20km/h sprint pace', icon: 'bolt', color: 'primary' },
  { id: '2', title: 'Altitude Peak', description: '5k total vertical climb', icon: 'mountain_flag', color: 'secondary' },
  { id: '3', title: 'Steady Pulse', description: '30 day active streak', icon: 'favorite', color: 'tertiary' },
  { id: '4', title: 'Iron Lungs', description: 'Sub 20min 5k run', icon: 'military_tech', color: 'secondary' }
];

export const POSTS: Post[] = [
  {
    id: '1',
    author: {
      name: 'ELENA VANCE',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA30dLv3JkqoHsZTsWC5OA48HzxaXQkhN8w1AP_kC48wRYv4h27CPrkCa_Ch4prLwCgf6G1ySBaJKMgcINULovVBXk_Qjg4fiXEGyttukC1AlhfF5mwqLMcoapd9Z_xrAmtrejVtiG1zv8OggdHcLF3nCyW1HLbFy4-hseguO7ipEV_hDPhGzP-d8lL87Fbcgt-CrcV-OlAUsomYv5OAc6xlxNByLnieBQWbhLKI5wPp70CARelhFb_E9Fq_NWJZXs-PR-MnT76dDw'
    },
    time: '2 HOURS AGO',
    type: 'LEG DAY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm8spMyswemPKVhGpfSTXU_seTOBeuLhIHkbw9K9rRql7saAFfJr1ULduZnByjZGP-bRYBQlM73GEC8_BhWLaZOuK7PrnXSytaT76k1iTMPFgrR3UcujD-CIdyLF8f3H0jRfYy3Pr8rn4Tw4hDmlhOl8soDTFaHk1XHgPICfOczGRWMAZJ5ATqp9EEiqoIHgT6VQzEkPpYIr88KAEbJoja6hoA7duWn2mRFdfwoCb0KgSKM05zzHSbFzDXMvdY71Zy_KC7kSmKiXA',
    content: 'Finally hit a new PR on the hack squat. The energy in the community lately is keeping me pushed to the absolute limit! ⚡️',
    likes: 242,
    comments: 18,
    stats: {
      duration: '1h 12m',
      calories: '842 KCAL'
    }
  },
  {
    id: '2',
    author: {
      name: 'MARCUS THORNE',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGAnGJbi28-X_zTu6Q7dzsiSCsXH582WI2C9dwLQev6j6ldeJtIuOMhSfGtwozzugiPvvMdKJn_1MgNgzB9KjPPx2nLINXJC7R12zJmO_VNfPuOD_cB-92Tn53i6q3H3k1zkqa9odbfkLOBXo-fOtHqPUHjiTXtDkqaDsHfGYaCXPM2opaBryCfcokeA4dACKkF68OLs45DQvYPNnJ7YPNLdQKDaVUOzjeXmyXDE8yvmACT7rwIzMGfOsn7s0fq3mB8UTc3cTz9HQ'
    },
    time: '5 HOURS AGO',
    type: 'ACHIEVEMENT',
    content: 'Marcus just completed his 500th kilometer this month. Absolute speed demon on the track today!',
    likes: 1210,
    comments: 45
  }
];
