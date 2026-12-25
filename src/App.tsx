/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppointmentBooking } from './components/AppointmentBooking';
import { ContactSection } from './components/ContactSection';
import { DailyRoutineDashboard } from './components/DailyRoutineDashboard';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ServicesSection } from './components/ServicesSection';
import { TelehealthSection } from './components/TelehealthSection';
import { useDailyRoutine } from './hooks/useDailyRoutine';
import { ConsultationType, PageRoute } from './types/clinic';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'routine',
  'telehealth',
  'doctors',
  'services',
  'booking',
  'contact',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | undefined>(undefined);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);
  const [preselectedConsultationType, setPreselectedConsultationType] = useState<
    ConsultationType | undefined
  >(undefined);

  const { state, stats, toggleTask, markPeriodComplete, resetToday } = useDailyRoutine();

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_ROUTES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleBookWithDoctor = useCallback(
    (doctorId: string) => {
      setPreselectedDoctorId(doctorId);
      setPreselectedConsultationType('in-clinic');
      navigate('booking');
    },
    [navigate]
  );

  const handleBookService = useCallback(
    (serviceId: string) => {
      setPreselectedServiceId(serviceId);
      setPreselectedConsultationType('in-clinic');
      navigate('booking');
    },
    [navigate]
  );

  const handleBookTelehealth = useCallback(
    (doctorId?: string) => {
      if (doctorId) {
        setPreselectedDoctorId(doctorId);
      }
      setPreselectedConsultationType('telehealth');
      navigate('booking');
    },
    [navigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F2942]">
        <Navbar currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  routineStats={{
                    totalCount: stats.totalCount,
                    completedCount: stats.completedCount,
                    remainingCount: stats.remainingCount,
                    percentage: stats.percentage,
                  }}
                  onNavigate={navigate}
                  onBookWithDoctor={handleBookWithDoctor}
                  onBookService={handleBookService}
                  onBookTelehealth={() => handleBookTelehealth()}
                />
              )}

              {currentPage === 'routine' && (
                <DailyRoutineDashboard
                  state={state}
                  stats={stats}
                  onToggleTask={toggleTask}
                  onMarkPeriodComplete={markPeriodComplete}
                  onResetToday={resetToday}
                  onNavigate={navigate}
                />
              )}

              {currentPage === 'telehealth' && (
                <TelehealthSection
                  onBookTelehealth={handleBookTelehealth}
                  onNavigate={navigate}
                />
              )}

              {currentPage === 'doctors' && (
                <DoctorsSection onBookWithDoctor={handleBookWithDoctor} />
              )}

              {currentPage === 'services' && (
                <ServicesSection onBookService={handleBookService} />
              )}

              {currentPage === 'booking' && (
                <AppointmentBooking
                  preselectedDoctorId={preselectedDoctorId}
                  preselectedServiceId={preselectedServiceId}
                  preselectedConsultationType={preselectedConsultationType}
                  onNavigate={navigate}
                />
              )}

              {currentPage === 'contact' && <ContactSection />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <OfflineIndicator />
      </div>
    </MotionConfig>
  );
}
