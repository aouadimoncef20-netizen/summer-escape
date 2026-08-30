import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import BookingModal from './BookingModal';

const BookingContext = createContext(null);

/**
 * BookingProvider — manages booking modal state globally.
 * Memoized context value to prevent unnecessary re-renders.
 */
export function BookingProvider({ children }) {
  const [booking, setBooking] = useState(null); // null | { open: true, preset }

  const openBooking = useCallback((preset = {}) => {
    setBooking({ open: true, preset });
  }, []);

  const closeBooking = useCallback(() => {
    setBooking(null);
  }, []);

  const clearBooking = useCallback(() => {
    setBooking(null);
  }, []);

  const value = useMemo(
    () => ({ openBooking, closeBooking, clearBooking, isOpen: !!booking }),
    [openBooking, closeBooking, clearBooking, booking]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      {booking && <BookingModal preset={booking.preset} onClose={closeBooking} />}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
