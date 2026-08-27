import React, { useState, useRef } from 'react';
import { RegistrationFormData, RegistrationRecord, FormErrors } from '../types';
import { REGISTRATION_API_URL, EVENT_DETAILS, getGoogleCalendarUrl } from '../config';
import { CustomSelect, SelectOption } from './CustomSelect';
import { 
  ShieldCheck, 
  Ticket, 
  Calendar, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  Users, 
  CheckCircle2, 
  Copy, 
  Check, 
  Clock, 
  Building2, 
  MessageSquare, 
  UserPlus, 
  Music,
  ArrowRight
} from 'lucide-react';

interface RegistrationCardProps {
  onSuccessRegistered?: (record: RegistrationRecord) => void;
}

const GUEST_OPTIONS: SelectOption[] = [
  { value: '', label: 'Select number of guests', disabled: false },
  { value: '1', label: '1 Guest (Self)' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5+', label: '5+ Guests (Family / Group)' },
];

export const RegistrationCard: React.FC<RegistrationCardProps> = ({ onSuccessRegistered }) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    mobile: '',
    email: '',
    guests: '',
    city: '',
    whatsapp: '',
    isSameAsMobile: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [registeredRecord, setRegisteredRecord] = useState<RegistrationRecord | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyPassCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Field element refs for auto-focusing the first invalid field
  const fullNameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);

  /**
   * Normalizes mobile numbers by stripping spaces, hyphens, and optional +91 / 91 prefix
   */
  const cleanMobileNumber = (raw: string): string => {
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith('0')) {
      digits = digits.slice(1);
    }
    return digits;
  };

  /**
   * Validates all form inputs
   */
  const validateForm = (): { isValid: boolean; newErrors: FormErrors; firstInvalidField: string | null } => {
    const newErrors: FormErrors = {};
    let firstInvalidField: string | null = null;

    // 1. Full Name Validation (Required, trimmed, min 2 chars)
    const trimmedName = formData.fullName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      newErrors.fullName = 'Please enter your full name.';
      if (!firstInvalidField) firstInvalidField = 'fullName';
    }

    // 2. Mobile Number Validation (Required, valid Indian 10 digits)
    const cleanedMobile = cleanMobileNumber(formData.mobile);
    if (!formData.mobile.trim() || cleanedMobile.length !== 10) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number.';
      if (!firstInvalidField) firstInvalidField = 'mobile';
    }

    // 3. Email Validation (Optional, but if provided must match valid format)
    const trimmedEmail = formData.email.trim();
    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        newErrors.email = 'Please enter a valid email address.';
        if (!firstInvalidField) firstInvalidField = 'email';
      }
    }

    // 4. Number of Guests Validation (Required)
    if (!formData.guests || formData.guests === '') {
      newErrors.guests = 'Please select the number of guests.';
      if (!firstInvalidField) firstInvalidField = 'guests';
    }

    // 5. WhatsApp Number Validation (Optional, but if entered must be valid 10 digits)
    const trimmedWhatsapp = formData.whatsapp.trim();
    if (trimmedWhatsapp) {
      const cleanedWa = cleanMobileNumber(formData.whatsapp);
      if (cleanedWa.length !== 10) {
        newErrors.whatsapp = 'Please enter a valid 10-digit WhatsApp number.';
        if (!firstInvalidField) firstInvalidField = 'whatsapp';
      }
    }

    return {
      isValid: Object.keys(newErrors).length === 0,
      newErrors,
      firstInvalidField,
    };
  };

  const handleInputChange = (field: keyof RegistrationFormData, value: string | boolean) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'mobile' && prev.isSameAsMobile) {
        updated.whatsapp = value as string;
      }
      return updated;
    });

    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleMobileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    handleInputChange('mobile', val);
    if (formData.isSameAsMobile) {
      handleInputChange('whatsapp', val);
    }
  };

  const focusField = (fieldName: string | null) => {
    if (!fieldName) return;
    if (fieldName === 'fullName' && fullNameRef.current) {
      fullNameRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      fullNameRef.current.focus();
    } else if (fieldName === 'mobile' && mobileRef.current) {
      mobileRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      mobileRef.current.focus();
    } else if (fieldName === 'email' && emailRef.current) {
      emailRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      emailRef.current.focus();
    } else if (fieldName === 'guests' && guestsRef.current) {
      guestsRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const selectBtn = guestsRef.current.querySelector('button');
      if (selectBtn) selectBtn.focus();
    } else if (fieldName === 'whatsapp' && whatsappRef.current) {
      whatsappRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      whatsappRef.current.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setApiError(null);

    const { isValid, newErrors, firstInvalidField } = validateForm();

    if (!isValid) {
      setErrors(newErrors);
      focusField(firstInvalidField);
      return;
    }

    setIsLoading(true);

    const generatedPassCode = 'RR-' + Math.floor(100000 + Math.random() * 900000);
    const newRecord: RegistrationRecord = {
      ...formData,
      fullName: formData.fullName.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      city: formData.city.trim(),
      whatsapp: formData.whatsapp.trim(),
      id: 'reg_' + Date.now(),
      passCode: generatedPassCode,
      registeredAt: new Date().toISOString(),
      seatCategory: 'Reserved Entry Pass',
    };

    try {
      if (REGISTRATION_API_URL) {
        const response = await fetch(REGISTRATION_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newRecord),
        });
        if (!response.ok) {
          throw new Error('API server returned error');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 550));
      }

      // Persist to localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('raas_rhythm_registrations') || '[]');
        existing.push(newRecord);
        localStorage.setItem('raas_rhythm_registrations', JSON.stringify(existing));
      } catch (err) {
        console.debug('Storage error', err);
      }

      setRegisteredRecord(newRecord);
      onSuccessRegistered?.(newRecord);
    } catch (error) {
      console.error('Registration failed', error);
      setApiError('Something went wrong with your reservation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetForm = () => {
    setRegisteredRecord(null);
    setFormData({
      fullName: '',
      mobile: '',
      email: '',
      guests: '',
      city: '',
      whatsapp: '',
      isSameAsMobile: false,
    });
    setErrors({});
    setApiError(null);
  };

  return (
    <div className="relative w-full">
      {/* Luxury Registration Card Container with Spacious Architectural Layout */}
      <div className="relative rounded-2xl bg-[#F8F0E1] text-[#294936] p-6 sm:p-9 md:p-10 shadow-[0_16px_50px_rgba(0,0,0,0.22)] border border-[#D6AD4B]/40 overflow-hidden">
        {/* Subtle Double Gold Filigree Hairline Inset */}
        <div className="absolute inset-3 sm:inset-4 rounded-xl border border-[#D6AD4B]/25 pointer-events-none" />
        <div className="absolute inset-4 sm:inset-5 rounded-lg border border-[#244A35]/10 pointer-events-none" />

        {!registeredRecord ? (
          <div>
            {/* Elevated Section Header */}
            <div className="text-center mb-7 sm:mb-8 pb-5 border-b border-[#244A35]/15 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#244A35]/10 text-[#244A35] font-['Inter'] text-[11px] font-semibold tracking-[0.2em] uppercase mb-2.5">
                <Ticket className="w-3.5 h-3.5 text-[#315B42]" />
                <span>COMPLIMENTARY ENTRY PASS</span>
              </div>

              <h3 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl font-bold tracking-wide text-[#204531] uppercase">
                RESERVE YOUR PLACE
              </h3>

              <p className="font-['Inter'] text-xs sm:text-sm text-[#294936]/80 mt-1.5 max-w-lg mx-auto leading-relaxed">
                Join us for a transcendent evening of soulful bhajans, live music, and sacred devotion.
              </p>
            </div>

            {/* Registration Form with Generous Spacing & Grouped Rows */}
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 relative z-10" noValidate>
              {/* Row 1: Full Name & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* Full Name Field */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] mb-2 font-['Inter']"
                  >
                    <User className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>FULL NAME</span>
                    <span className="text-[#A63D3D] font-bold">*</span>
                  </label>
                  <input
                    ref={fullNameRef}
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    disabled={isLoading}
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] placeholder-[#8A948C] shadow-sm outline-none transition-all duration-200 ${
                      errors.fullName
                        ? 'border-2 border-[#A63D3D] focus:ring-4 focus:ring-[#A63D3D]/15'
                        : 'border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="text-xs text-[#A63D3D] mt-1.5 font-['Inter'] font-medium flex items-center gap-1">
                      <span>•</span> {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number Field */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] mb-2 font-['Inter']"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>MOBILE NUMBER</span>
                    <span className="text-[#A63D3D] font-bold">*</span>
                  </label>
                  <input
                    ref={mobileRef}
                    id="mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    value={formData.mobile}
                    onChange={handleMobileInput}
                    placeholder="10-digit mobile number"
                    disabled={isLoading}
                    aria-required="true"
                    aria-invalid={!!errors.mobile}
                    aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] placeholder-[#8A948C] shadow-sm outline-none transition-all duration-200 ${
                      errors.mobile
                        ? 'border-2 border-[#A63D3D] focus:ring-4 focus:ring-[#A63D3D]/15'
                        : 'border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15'
                    }`}
                  />
                  {errors.mobile && (
                    <p id="mobile-error" role="alert" className="text-xs text-[#A63D3D] mt-1.5 font-['Inter'] font-medium flex items-center gap-1">
                      <span>•</span> {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email Address & Number of Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* Email Address Field (Optional) */}
                <div>
                  <label
                    htmlFor="email"
                    className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] mb-2 font-['Inter']"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>EMAIL ADDRESS</span>
                    <span className="text-[11px] font-normal text-[#294936]/60 lowercase">(optional)</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="you@example.com"
                    disabled={isLoading}
                    aria-required="false"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] placeholder-[#8A948C] shadow-sm outline-none transition-all duration-200 ${
                      errors.email
                        ? 'border-2 border-[#A63D3D] focus:ring-4 focus:ring-[#A63D3D]/15'
                        : 'border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-xs text-[#A63D3D] mt-1.5 font-['Inter'] font-medium flex items-center gap-1">
                      <span>•</span> {errors.email}
                    </p>
                  )}
                </div>

                {/* Number of Guests Custom Dropdown */}
                <div ref={guestsRef}>
                  <CustomSelect
                    id="guests"
                    name="guests"
                    label="NUMBER OF GUESTS"
                    required
                    options={GUEST_OPTIONS}
                    value={formData.guests}
                    onChange={(val) => handleInputChange('guests', val)}
                    placeholder="Select number of guests"
                    error={errors.guests}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Row 3: City & WhatsApp Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* City Field */}
                <div>
                  <label
                    htmlFor="city"
                    className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] mb-2 font-['Inter']"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>CITY / LOCATION</span>
                    <span className="text-[11px] font-normal text-[#294936]/60 lowercase">(optional)</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="e.g. Gurugram, Delhi NCR"
                    disabled={isLoading}
                    aria-required="false"
                    className="w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] placeholder-[#8A948C] border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15 shadow-sm outline-none transition-all duration-200"
                  />
                </div>

                {/* WhatsApp Number Field with Toggle */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="whatsapp"
                      className="flex items-center gap-1.5 text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#244A35] font-['Inter']"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#315B42]" />
                      <span>WHATSAPP NUMBER</span>
                    </label>

                    {/* Quick Sync Toggle */}
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#244A35] font-medium cursor-pointer select-none bg-[#244A35]/5 px-2 py-0.5 rounded-md hover:bg-[#244A35]/10 transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.isSameAsMobile}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          handleInputChange('isSameAsMobile', checked);
                          if (checked) {
                            handleInputChange('whatsapp', formData.mobile);
                          }
                        }}
                        className="rounded border-[#244A35] text-[#244A35] focus:ring-[#315B42] w-3.5 h-3.5 cursor-pointer accent-[#244A35]"
                      />
                      <span>Same as mobile</span>
                    </label>
                  </div>
                  <input
                    ref={whatsappRef}
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => {
                      handleInputChange('whatsapp', e.target.value);
                      if (formData.isSameAsMobile) {
                        handleInputChange('isSameAsMobile', false);
                      }
                    }}
                    placeholder="WhatsApp number for pass updates"
                    disabled={isLoading}
                    aria-required="false"
                    aria-invalid={!!errors.whatsapp}
                    aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
                    className={`w-full h-[52px] sm:h-[54px] px-4 rounded-xl bg-[#FFFDF7] text-[14px] sm:text-[15px] font-['Inter'] text-[#204531] placeholder-[#8A948C] shadow-sm outline-none transition-all duration-200 ${
                      errors.whatsapp
                        ? 'border-2 border-[#A63D3D] focus:ring-4 focus:ring-[#A63D3D]/15'
                        : 'border border-[#244A35]/35 hover:border-[#244A35] focus:border-[#315B42] focus:ring-4 focus:ring-[#315B42]/15'
                    }`}
                  />
                  {errors.whatsapp && (
                    <p id="whatsapp-error" role="alert" className="text-xs text-[#A63D3D] mt-1.5 font-['Inter'] font-medium flex items-center gap-1">
                      <span>•</span> {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>

              {/* API Level Inline Error Notice */}
              {apiError && (
                <div role="alert" className="text-center text-xs text-[#A63D3D] bg-[#A63D3D]/10 py-3 px-4 rounded-xl font-medium font-['Inter'] border border-[#A63D3D]/25">
                  {apiError}
                </div>
              )}

              {/* Form Footer Action Area */}
              <div className="pt-3 sm:pt-4">
                {/* Primary Action Button: REGISTER NOW */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group w-full min-h-[54px] sm:min-h-[58px] px-6 py-3.5 rounded-xl font-['Inter'] text-xs sm:text-sm tracking-[0.14em] uppercase font-bold text-[#F8F0E1] bg-[#244A35] hover:bg-[#1A3828] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#244A35]/30 transition-all duration-200 cursor-pointer shadow-[0_4px_16px_rgba(36,74,53,0.35)] hover:shadow-[0_6px_24px_rgba(36,74,53,0.45)] border border-[#D6AD4B]/50 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 select-none"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#F8F0E1] border-t-transparent rounded-full animate-spin flex-shrink-0" />
                      <span>RESERVING YOUR PLACE...</span>
                    </>
                  ) : (
                    <>
                      <span>CONFIRM RESERVATION</span>
                      <ArrowRight className="w-4 h-4 text-[#D6AD4B] transition-transform duration-200 group-hover:translate-x-1 flex-shrink-0" />
                    </>
                  )}
                </button>

                {/* Privacy & Guarantee Ribbon */}
                <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] sm:text-xs text-[#294936]/75 mt-3.5 text-center font-['Inter']">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>Free Pass Confirmation</span>
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>Saturday, 05 Sept 2026</span>
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#315B42]" />
                    <span>Felix Plaza, Sector 82A</span>
                  </span>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Premium Success Confirmation Pass Card */
          <div className="text-center py-4 sm:py-6 px-1 sm:px-2 space-y-6 relative z-10">
            {/* Header Badge */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#244A35]/10 text-[#244A35] font-['Inter'] text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase border border-[#244A35]/15">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#315B42]" />
                <span>RESERVATION CONFIRMED</span>
              </div>

              <h3 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-[#204531] leading-tight">
                YOU'RE REGISTERED!
              </h3>

              <p className="text-xs sm:text-sm text-[#294936]/85 font-['Inter'] max-w-md mx-auto leading-relaxed">
                Your place at <strong className="font-semibold text-[#204531]">Raas Rhythm</strong> has been successfully reserved.
              </p>
            </div>

            {/* Authentic Luxury Entry Ticket Pass */}
            <div className="relative bg-[#FFFDF7] rounded-2xl border-2 border-[#D6AD4B]/60 shadow-[0_12px_40px_rgba(36,74,53,0.14)] text-left max-w-xl mx-auto overflow-hidden">
              {/* Ticket Top Golden Accent Bar */}
              <div className="h-2 w-full bg-gradient-to-r from-[#244A35] via-[#D6AD4B] to-[#244A35]" />

              {/* Pass Header Section */}
              <div className="p-5 sm:p-6 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#D6AD4B]/20">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#D6AD4B]" />
                    <span className="font-['Inter'] text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#244A35]">
                      FELIX PLAZA PRESENTS
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D6AD4B]/20 text-[#244A35] font-['Inter'] text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase">
                    <Ticket className="w-3 h-3 text-[#244A35]" />
                    <span>COMPLIMENTARY ACCESS</span>
                  </span>
                </div>

                {/* Pass Code Hero Block */}
                <div className="bg-[#F8F0E1]/80 rounded-xl p-4 border border-[#D6AD4B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.15em] text-[#244A35]/70 uppercase flex items-center gap-1.5 font-['Inter']">
                      <Ticket className="w-3.5 h-3.5 text-[#315B42]" />
                      <span>ENTRY PASS CODE</span>
                    </span>
                    <span className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#204531] block mt-0.5">
                      {registeredRecord.passCode}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyPassCode(registeredRecord.passCode)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#244A35] hover:bg-[#1A3828] active:bg-[#162e21] active:scale-95 text-[#F8F0E1] text-xs font-bold tracking-[0.1em] uppercase font-['Inter'] transition-all duration-150 shadow-sm border border-[#D6AD4B]/50 hover:border-[#D6AD4B] cursor-pointer self-stretch sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD4B]"
                    title="Copy Entry Pass Code"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-4 h-4 text-[#E7C66A] flex-shrink-0" />
                        <span className="text-[#E7C66A]">COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D6AD4B] flex-shrink-0" />
                        <span>COPY CODE</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Perforated Ticket Divider with Notches */}
              <div className="relative flex items-center my-1">
                {/* Left Scalloped Notch */}
                <div className="w-4 h-8 bg-[#F8F0E1] rounded-r-full border-r-2 border-y-2 border-[#D6AD4B]/60 -ml-[2px]" />
                {/* Dashed Tear Line */}
                <div className="flex-1 border-b-2 border-dashed border-[#D6AD4B]/40 mx-2" />
                {/* Right Scalloped Notch */}
                <div className="w-4 h-8 bg-[#F8F0E1] rounded-l-full border-l-2 border-y-2 border-[#D6AD4B]/60 -mr-[2px]" />
              </div>

              {/* Pass Details Body */}
              <div className="p-5 sm:p-6 pt-3 space-y-4">
                {/* Guest Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Guest Name */}
                  <div className="bg-[#F8F0E1]/40 rounded-xl p-3 border border-[#244A35]/10">
                    <span className="text-[#244A35]/65 font-['Inter'] text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1 mb-1">
                      <User className="w-3.5 h-3.5 text-[#315B42]" />
                      <span>Guest Name</span>
                    </span>
                    <span className="font-semibold text-[#204531] text-sm sm:text-base font-['Inter'] block truncate">
                      {registeredRecord.fullName}
                    </span>
                  </div>

                  {/* Reserved Guests */}
                  <div className="bg-[#F8F0E1]/40 rounded-xl p-3 border border-[#244A35]/10">
                    <span className="text-[#244A35]/65 font-['Inter'] text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1 mb-1">
                      <Users className="w-3.5 h-3.5 text-[#315B42]" />
                      <span>Reserved Guests</span>
                    </span>
                    <span className="font-semibold text-[#204531] text-sm sm:text-base font-['Inter'] block">
                      {registeredRecord.guests === '1'
                        ? '1 Guest (Self)'
                        : registeredRecord.guests === '5+'
                        ? '5+ Guests (Family / Group)'
                        : `${registeredRecord.guests} Guests`}
                    </span>
                  </div>
                </div>

                {/* Event Schedule & Venue Highlight */}
                <div className="rounded-xl p-4 bg-[#244A35]/5 border border-[#244A35]/15 space-y-2.5 font-['Inter']">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#315B42] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-[#204531] text-sm sm:text-[15px] block">
                        05 September 2026 • 6:30 PM
                      </span>
                      <span className="text-xs text-[#244A35]/75 flex items-center gap-1.5 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-[#315B42] flex-shrink-0" />
                        <span>Doors open at 6:00 PM • Live Music & Devotional Fusion</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#244A35]/10">
                    <MapPin className="w-4 h-4 text-[#315B42] mt-0.5 flex-shrink-0" />
                    <div className="flex-1 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[#204531] text-sm block">
                          Felix Plaza, Sector 82A, Gurugram
                        </span>
                        <span className="text-xs text-[#244A35]/70">
                          Main Open Arena, Gurugram, Haryana
                        </span>
                      </div>
                      <a
                        href={EVENT_DETAILS.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#244A35]/10 hover:bg-[#244A35]/20 active:scale-95 text-[#204531] text-xs font-bold tracking-wider uppercase transition-all duration-150 font-['Inter'] border border-[#244A35]/15"
                      >
                        <span>View Map</span>
                        <ArrowRight className="w-3 h-3 -rotate-45" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Responsive Grid with Elevated Contrast */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto w-full">
              {/* Primary Action Button: Add to Calendar */}
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full min-h-[50px] sm:min-h-[52px] px-5 py-3 rounded-xl bg-[#244A35] hover:bg-[#1A3828] active:bg-[#162e21] active:scale-[0.98] text-[#F8F0E1] text-xs sm:text-[13px] font-bold tracking-[0.08em] uppercase font-['Inter'] transition-all duration-200 shadow-[0_4px_16px_rgba(36,74,53,0.3)] hover:shadow-[0_6px_22px_rgba(36,74,53,0.45)] border border-[#D6AD4B]/50 hover:border-[#D6AD4B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#244A35]/25 select-none cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#D6AD4B] flex-shrink-0" />
                <span>Add to Google Calendar</span>
              </a>

              {/* Secondary Action Button: Register Another Guest */}
              <button
                type="button"
                onClick={handleResetForm}
                className="inline-flex items-center justify-center gap-2.5 w-full min-h-[50px] sm:min-h-[52px] px-5 py-3 rounded-xl bg-[#244A35]/5 hover:bg-[#244A35]/12 active:bg-[#244A35]/20 active:scale-[0.98] text-[#204531] text-xs sm:text-[13px] font-bold tracking-[0.08em] uppercase font-['Inter'] transition-all duration-200 border-2 border-[#244A35]/35 hover:border-[#244A35]/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#244A35]/20 select-none cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-[#244A35] flex-shrink-0" />
                <span>Register Another Guest</span>
              </button>
            </div>

            {/* Ornamental Signature Sign-off */}
            <div className="pt-3 pb-1">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#315B42]/40" />
                <Music className="w-4 h-4 text-[#315B42]" />
                <p className="font-['Cormorant_Garamond'] text-xl sm:text-2xl font-bold text-[#315B42] uppercase tracking-[0.2em]">
                  SEE YOU AT RAAS RHYTHM
                </p>
                <Music className="w-4 h-4 text-[#315B42]" />
                <span className="h-px w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#315B42]/40" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
