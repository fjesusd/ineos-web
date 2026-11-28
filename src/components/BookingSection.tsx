import { useState, type FormEvent } from 'react';
import { Calendar, Check, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { CONVERSION_BENEFITS } from '../data/grenadierContent';
import {
  AVAILABLE_TIME_SLOTS,
  SHOWROOM_LOCATIONS,
  buildBookingConfirmation,
  getDefaultBookingDate,
  getMinBookingDate,
  validateBookingForm,
  type BookingConfirmation,
  type BookingFormErrors,
  type BookingFormValues,
  type VehicleVersion,
} from '../utils/booking';

interface BookingSectionProps {
  selectedVersion: VehicleVersion;
  onVersionChange: (version: VehicleVersion) => void;
}

export function BookingSection({
  selectedVersion,
  onVersionChange,
}: BookingSectionProps) {
  const [cityId, setCityId] = useState<string>(SHOWROOM_LOCATIONS[0].id);
  const [date, setDate] = useState<string>(() => getDefaultBookingDate());
  const [timeSlot, setTimeSlot] = useState<string>(AVAILABLE_TIME_SLOTS[1]);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const selectedLocation =
    SHOWROOM_LOCATIONS.find((loc) => loc.id === cityId) ?? SHOWROOM_LOCATIONS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: BookingFormValues = {
      version: selectedVersion,
      cityId,
      date,
      timeSlot,
      fullName,
      phone,
      email,
    };

    const validationErrors = validateBookingForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setConfirmation(buildBookingConfirmation(payload));
  };

  const handleResetConfirmation = () => {
    setConfirmation(null);
  };

  return (
    <section
      id="agenda"
      className="scroll-mt-16 bg-[#F6F5F1] text-[#111315] py-16 sm:py-20 lg:py-24 border-b border-neutral-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Persuasion & Value Stack */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-3">
                Por qué elegir Grenadier
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] text-balance leading-[1.12]">
                {CONVERSION_BENEFITS.title}
              </h2>
            </div>

            <ul className="space-y-4">
              {CONVERSION_BENEFITS.items.map((item) => (
                <li
                  key={item.lead}
                  className="flex items-start gap-3.5 pb-4 border-b border-neutral-200 last:border-b-0 last:pb-0"
                >
                  <span
                    className="mt-0.5 w-5 h-5 flex items-center justify-center bg-[#111315] text-white shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-800">
                    <strong className="font-bold text-[#111315]">{item.lead}:</strong>{' '}
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="bg-white border border-neutral-200 p-6">
              <p className="text-xs font-bold tracking-wide text-neutral-500 mb-1.5">
                Respaldo directo en México
              </p>
              <p className="text-lg font-extrabold text-[#111315] tabular-nums">
                Garantía de 5 años o 100,000 km
              </p>
              <p className="text-sm text-neutral-600 mt-1">
                Atención personalizada con especialistas 4x4 en nuestras sedes oficiales.
              </p>
            </div>
          </div>

          {/* Right Column: High-Conversion Test Drive Form */}
          <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 sm:p-9 lg:p-10">
            <div className="mb-8">
              <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-2">
                Experiencia al volante
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111315]">
                Agenda tu prueba de manejo
              </h3>
              <p className="text-sm sm:text-base font-normal text-neutral-600 mt-2 leading-relaxed">
                Ninguna ficha técnica reemplaza sentirla al volante. Elige tu ciudad y el horario que mejor te acomode.
              </p>
            </div>

            {confirmation ? (
              <div
                data-testid="booking-confirmation"
                className="pt-6 border-t border-neutral-200 space-y-6"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold tracking-wide text-emerald-700 mb-1">
                      Solicitud confirmada
                    </p>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-[#111315]">
                      Tu prueba de manejo ha sido agendada
                    </h4>
                    <p className="text-sm text-neutral-600 mt-1">
                      Folio de reservación:{' '}
                      <strong className="font-bold text-[#111315] tabular-nums">
                        {confirmation.confirmationCode}
                      </strong>
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Versión elegida
                    </dt>
                    <dd className="font-bold text-[#111315] mt-1">
                      {confirmation.versionLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Ciudad y distribuidor
                    </dt>
                    <dd className="font-bold text-[#111315] mt-1">
                      {confirmation.cityLabel} · {confirmation.showroom}
                    </dd>
                    <dd className="text-xs text-neutral-600 mt-0.5">{confirmation.address}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Fecha y horario
                    </dt>
                    <dd className="font-bold text-[#111315] mt-1 tabular-nums">
                      {confirmation.date} · {confirmation.timeSlot} hrs
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Titular
                    </dt>
                    <dd className="font-bold text-[#111315] mt-1">{confirmation.fullName}</dd>
                    <dd className="text-xs text-neutral-600 mt-0.5">{confirmation.email}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleResetConfirmation}
                    className="px-5 py-3 text-xs font-bold tracking-wide text-[#111315] border border-neutral-300 hover:border-[#111315] transition-colors cursor-pointer"
                  >
                    Modificar o agendar otra cita
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Version Selector */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#111315] mb-2">
                    1. Selecciona tu versión
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['fieldmaster', 'trialmaster'] as VehicleVersion[]).map((ver) => {
                      const active = selectedVersion === ver;
                      return (
                        <button
                          key={ver}
                          type="button"
                          onClick={() => onVersionChange(ver)}
                          aria-pressed={active}
                          className={`px-4 py-3.5 text-left border transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#111315] text-white border-[#111315]'
                              : 'bg-[#FAF9F6] text-[#111315] border-neutral-300 hover:border-[#111315]'
                          }`}
                        >
                          <span className="block text-sm font-bold">
                            {ver === 'fieldmaster' ? 'Fieldmaster' : 'Trialmaster'}
                          </span>
                          <span
                            className={`block text-xs mt-0.5 ${
                              active ? 'text-neutral-300' : 'text-neutral-600'
                            }`}
                          >
                            {ver === 'fieldmaster'
                              ? 'Confort y equipamiento premium'
                              : 'Máxima capacidad off-road'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* City & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-city"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111315] mb-2"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
                      <span>Ciudad</span>
                    </label>
                    <select
                      id="booking-city"
                      value={cityId}
                      onChange={(e) => setCityId(e.target.value)}
                      className="w-full h-12 px-3.5 text-sm font-medium bg-[#FAF9F6] border border-neutral-300 text-[#111315] focus:outline-none focus:border-[#111315]"
                    >
                      {SHOWROOM_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.city}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-neutral-500 mt-1.5">
                      {selectedLocation.showroom} · {selectedLocation.address}
                    </p>
                    {errors.cityId && (
                      <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                        {errors.cityId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111315] mb-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
                      <span>Fecha preferida</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getMinBookingDate()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-12 px-3.5 text-sm font-medium bg-[#FAF9F6] border border-neutral-300 text-[#111315] tabular-nums focus:outline-none focus:border-[#111315]"
                    />
                    {errors.date && (
                      <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                        {errors.date}
                      </p>
                    )}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111315] mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
                    <span>Horario disponible</span>
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                    {AVAILABLE_TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          aria-pressed={active}
                          className={`py-2.5 px-3 text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#111315] text-white border-[#111315]'
                              : 'bg-[#FAF9F6] text-neutral-800 border-neutral-300 hover:border-[#111315]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                      {errors.timeSlot}
                    </p>
                  )}
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-neutral-200">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111315] mb-2"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="Ej. Carlos Hernández"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-12 px-3.5 text-sm font-medium bg-[#FAF9F6] border border-neutral-300 text-[#111315] placeholder:text-neutral-400 focus:outline-none focus:border-[#111315]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111315] mb-2"
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      placeholder="Ej. 55 1234 5678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-12 px-3.5 text-sm font-medium bg-[#FAF9F6] border border-neutral-300 text-[#111315] placeholder:text-neutral-400 tabular-nums focus:outline-none focus:border-[#111315]"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111315] mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      placeholder="nombre@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 px-3.5 text-sm font-medium bg-[#FAF9F6] border border-neutral-300 text-[#111315] placeholder:text-neutral-400 focus:outline-none focus:border-[#111315]"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs font-semibold text-[#C8102E] mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 text-sm font-bold tracking-wide text-white bg-[#C8102E] hover:bg-[#A60D26] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  Confirmar Prueba de Manejo
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
