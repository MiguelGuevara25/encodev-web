"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { paymentNote } from "../data";
import FieldError from "./FieldError";

type QuoteModalProps = {
  open: boolean;
  /** Servicio que la persona eligió antes de abrir la ventana */
  service?: string;
  onClose: () => void;
};

type QuoteFormValues = {
  name: string;
  contact: string;
  projectType: string;
  description: string;
  budget: string;
};

const WHATSAPP_NUMBER = "51931130017";

export default function QuoteModal({ open, service, onClose }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    defaultValues: {
      name: "",
      contact: "",
      projectType: "",
      description: "",
      budget: "",
    },
  });

  // <dialog> nativo: mantiene el teclado dentro y devuelve el foco al cerrar
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (service) setValue("projectType", service);
    dialog.showModal();
    document.getElementById("quote-name")?.focus();
    return () => {
      document.body.style.overflow = originalOverflow;
      dialog.close();
    };
  }, [open, service, setValue]);

  const onSubmit = (data: QuoteFormValues) => {
    const message =
      "*SOLICITUD DE COTIZACIÓN - ENCODEV*\n\n" +
      `*Nombre / Empresa:* ${data.name || "-"}\n` +
      `*Contacto (Teléfono/Correo):* ${data.contact || "-"}\n` +
      `*Tipo de proyecto:* ${data.projectType || "-"}\n` +
      `*Presupuesto aproximado:* ${data.budget || "A definir"}\n\n` +
      `*¿Qué necesita resolver?*\n${data.description || "-"}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setSent(true);
  };

  // Lo escrito se conserva al cerrar; solo se borra si ya pasó a WhatsApp
  const handleClose = () => {
    if (sent) {
      setSent(false);
      reset();
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quote-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="modal-panel m-auto w-[calc(100%-2rem)] max-w-xl max-h-[90dvh] bg-brand-white rounded-2xl shadow-[0_40px_120px_-60px_rgba(37,75,94,0.9)] overflow-hidden backdrop:bg-brand-navy/70"
    >
      <div className="flex flex-col max-h-[90dvh]">
        <div className="flex items-start justify-between px-6 sm:px-10 pt-8 sm:pt-10">
          <div>
            <h2 id="quote-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">
              Cuenta tu proyecto
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-navy/80 max-w-md">
              Completa estos datos y recibe una cotización en menos de 48 horas.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="ml-2 -mt-2 -mr-3 w-11 h-11 shrink-0 flex items-center justify-center text-brand-navy/80 hover:text-brand-navy transition-colors"
            aria-label="Cerrar"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto">
          {!sent ? (
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="px-6 sm:px-10 pb-8 sm:pb-10 mt-8 space-y-5">
              <div className="space-y-2">
                <label htmlFor="quote-name" className="text-sm font-bold text-brand-navy">
                  Nombre y apellido / Empresa
                </label>
                <input
                  id="quote-name"
                  autoComplete="name"
                  {...register("name", {
                    required: "Escribe tu nombre o el de tu empresa",
                  })}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name && "quote-name-error"}
                  placeholder="Ej. Juan Pérez / Mi Empresa SAC"
                  className="w-full px-4 py-3 rounded-xl border border-brand-navy/50 focus:border-brand-navy transition-colors text-brand-navy placeholder:text-brand-navy/75"
                />
                <FieldError id="quote-name-error" text={errors.name?.message} />
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-contact" className="text-sm font-bold text-brand-navy">
                  Teléfono o correo
                </label>
                <input
                  id="quote-contact"
                  {...register("contact", {
                    required: "Escribe un teléfono o un correo para responderte",
                  })}
                  aria-invalid={!!errors.contact}
                  aria-describedby={errors.contact && "quote-contact-error"}
                  placeholder="Ej. +51 999 999 999 o nombre@empresa.com"
                  className="w-full px-4 py-3 rounded-xl border border-brand-navy/50 focus:border-brand-navy transition-colors text-brand-navy placeholder:text-brand-navy/75"
                />
                <FieldError id="quote-contact-error" text={errors.contact?.message} />
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-projectType" className="text-sm font-bold text-brand-navy">
                  Tipo de proyecto
                </label>
                <select
                  id="quote-projectType"
                  {...register("projectType", {
                    required: "Elige una opción. Si no sabes cuál, elige Otro",
                  })}
                  aria-invalid={!!errors.projectType}
                  aria-describedby={errors.projectType && "quote-projectType-error"}
                  className="w-full px-4 py-3 rounded-xl border border-brand-navy/50 focus:border-brand-navy transition-colors text-brand-navy"
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  <option value="Landing page">Landing page · desde S/650</option>
                  <option value="Página web">Página web · desde S/1,000</option>
                  <option value="Carta digital">Carta digital · S/29 al mes o S/290 al año</option>
                  <option value="Proyecto a medida">Proyecto a medida · a cotizar</option>
                  <option value="Otro">Otro</option>
                </select>
                <FieldError id="quote-projectType-error" text={errors.projectType?.message} />
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-budget" className="text-sm font-bold text-brand-navy">
                  Presupuesto aproximado (opcional)
                </label>
                <select
                  id="quote-budget"
                  {...register("budget")}
                  className="w-full px-4 py-3 rounded-xl border border-brand-navy/50 focus:border-brand-navy transition-colors text-brand-navy"
                >
                  <option value="">A definir</option>
                  <option value="< S/ 2,000">&lt; S/ 2,000</option>
                  <option value="S/ 2,000 - S/ 5,000">S/ 2,000 - S/ 5,000</option>
                  <option value="S/ 5,000 - S/ 10,000">S/ 5,000 - S/ 10,000</option>
                  <option value="> S/ 10,000">&gt; S/ 10,000</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-description" className="text-sm font-bold text-brand-navy">
                  ¿Qué necesitas?
                </label>
                <textarea
                  id="quote-description"
                  {...register("description", {
                    required: "Cuenta en una línea qué necesitas",
                  })}
                  aria-invalid={!!errors.description}
                  aria-describedby={errors.description && "quote-description-error"}
                  rows={5}
                  placeholder="Ej. Necesito una página web para mi negocio, o un sistema para controlar ventas e inventario..."
                  className="w-full px-4 py-3 rounded-xl border border-brand-navy/50 focus:border-brand-navy transition-colors text-brand-navy placeholder:text-brand-navy/75 resize-none"
                />
                <FieldError id="quote-description-error" text={errors.description?.message} />
              </div>

              <div className="flex flex-col gap-4 pt-2">
                <p className="text-xs text-brand-navy/80 text-center">
                  {paymentNote}
                </p>
                <p className="text-xs text-brand-navy/80 text-center">
                  Se abrirá WhatsApp con tu mensaje ya escrito. Solo tienes que enviarlo.
                </p>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange hover:text-brand-ink transition-colors duration-300 text-center"
                >
                  Continuar en WhatsApp
                </button>
              </div>
            </form>
          ) : (
            <div className="px-6 sm:px-10 pb-8 sm:pb-10 mt-8 space-y-6">
              <div className="rounded-2xl border border-brand-navy/8 bg-brand-white p-6 sm:p-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.33334 11L9.91668 13.5833L14.6667 8.83334M20.1667 11C20.1667 16.0626 16.0626 20.1667 11 20.1667C5.9374 20.1667 1.83334 16.0626 1.83334 11C1.83334 5.9374 5.9374 1.83334 11 1.83334C16.0626 1.83334 20.1667 5.9374 20.1667 11Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-brand-navy">
                  Envía el mensaje en WhatsApp
                </h3>
                <p className="mt-2 text-brand-navy/80 max-w-md mx-auto">
                  Tu solicitud ya está escrita ahí. Cuando la envíes, recibirás una cotización en menos de 48 horas.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleClose}
                  className="w-full px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange hover:text-brand-ink transition-colors duration-300"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    setSent(false);
                    reset();
                  }}
                  className="w-full px-8 py-4 border border-brand-navy/15 font-bold rounded-full hover:border-brand-navy transition-colors text-brand-navy"
                >
                  Escribir otra solicitud
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
