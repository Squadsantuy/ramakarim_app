import React from 'react';

export interface Student {
  id: number;
  nisn?: string;
  name: string;
  class_name?: string; // Match database column often used
  class?: string;      // Legacy support
  points: number;
}

export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
}

export interface JournalEntry {
  id?: number;
  date: string;
  fastingStatus: 'Penuh' | 'Setengah Hari' | 'Tidak Puasa';
  sahur: boolean;
  iftar: boolean;
  prayers: {
    fardu: {
      subuh: boolean;
      dhuhur: boolean;
      ashar: boolean;
      maghrib: boolean;
      isya: boolean;
    };
    sunnah: {
      tarawih: boolean;
      witir: boolean;
      dhuha: boolean;
      tahajud: boolean;
    };
  };
  other: {
    tadarus: {
      juz: string;
      surat: string;
      ayat: string;
    };
    infaq: number;
  };
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
}

export interface LearningMaterial {
  title: string;
  content: React.ReactNode;
}

export interface LearningChapter {
  id: string;
  title: string;
  materials: LearningMaterial[];
}