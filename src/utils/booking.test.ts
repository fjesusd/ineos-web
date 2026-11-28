import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingConfirmation,
  getDefaultBookingDate,
  getMinBookingDate,
  normalizePhoneDigits,
  validateBookingForm,
  type BookingFormValues,
} from './booking';

const FIXED_TODAY = new Date('2026-11-27T12:00:00Z');

function createValidValues(): BookingFormValues {
  return {
    version: 'fieldmaster',
    cityId: 'cdmx',
    date: '2026-11-28',
    timeSlot: '12:00',
    fullName: 'Alejandro Mendoza',
    phone: '55 1234 5678',
    email: 'alejandro@empresa.mx',
  };
}

test('getMinBookingDate and getDefaultBookingDate return deterministic ISO dates', () => {
  assert.equal(getMinBookingDate(FIXED_TODAY), '2026-11-27');
  assert.equal(getDefaultBookingDate(FIXED_TODAY), '2026-11-28');
});

test('normalizePhoneDigits strips formatting characters', () => {
  assert.equal(normalizePhoneDigits('+52 (55) 1234-5678'), '525512345678');
});

test('validateBookingForm passes for complete valid submission', () => {
  const errors = validateBookingForm(createValidValues(), FIXED_TODAY);
  assert.deepEqual(errors, {});
});

test('validateBookingForm catches invalid email, short phone, past date, and empty name', () => {
  const invalid: BookingFormValues = {
    version: 'trialmaster',
    cityId: 'invalid-city',
    date: '2026-11-26',
    timeSlot: '23:00',
    fullName: 'Al',
    phone: '12345',
    email: 'correo-invalido',
  };

  const errors = validateBookingForm(invalid, FIXED_TODAY);
  assert.ok(errors.cityId);
  assert.ok(errors.date);
  assert.ok(errors.timeSlot);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
});

test('buildBookingConfirmation produces readable confirmation summary with code', () => {
  const values = createValidValues();
  values.version = 'trialmaster';
  values.cityId = 'mty';

  const summary = buildBookingConfirmation(values);
  assert.match(summary.confirmationCode, /^IG-MTY-TM-\d{4}$/);
  assert.equal(summary.cityLabel, 'MTY');
  assert.equal(summary.showroom, 'INEOS San Pedro');
  assert.equal(summary.versionLabel, 'Grenadier Station Wagon Trialmaster');

  const saltilloSummary = buildBookingConfirmation({ ...values, cityId: 'saltillo' });
  assert.match(saltilloSummary.confirmationCode, /^IG-SAL-TM-\d{4}$/);
  assert.equal(saltilloSummary.cityLabel, 'Saltillo');
});
