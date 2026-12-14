'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { CalendarTile } from '@/components/CalendarTile';
import { HabitsTile } from '@/components/HabitsTile';
import { EntertainmentTile } from '@/components/EntertainmentTile';
import { NewsTile } from '@/components/NewsTile';
import { ProfileModal } from '@/components/ProfileModal';
import { AdaptationModal } from '@/components/AdaptationModal';

export default function HomePage() {
  const { isHydrated } = useApp();
  const [profileOpen, setProfileOpen] = useState(false);
  const [adaptationOpen, setAdaptationOpen] = useState(false);

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
        Загрузка личного кабинета...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onOpenProfile={() => setProfileOpen(true)}
        onOpenAdaptation={() => setAdaptationOpen(true)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Левая колонка: Календарь и Привычки */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <CalendarTile />
          <HabitsTile />
        </div>

        {/* Правая колонка: Развлечения и Новости */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <EntertainmentTile />
          <NewsTile />
        </div>
      </main>

      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}
      {adaptationOpen && <AdaptationModal onClose={() => setAdaptationOpen(false)} />}
    </div>
  );
}