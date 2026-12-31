"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { paymentNote } from "../data";
import FieldError from "./FieldError";

// Clave pública de Web3Forms: indica a qué correo llegan los mensajes.
// Se obtiene en https://web3forms.com y puede estar en el código del sitio.
const WEB3FORMS_ACCESS_KEY = "ff1f08df-9201-4108-8e0b-7f8b4c1311d2";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WHATSAPP_URL =
  "https://wa.me/51931130017?text=Hola%20Encodev%2C%20quiero%20un%20presupuesto%20para%20mi%20proyecto.";

const labelClass = "block text-sm font-bold text-brand-navy mb-2";
const fieldClass =
  "w-full px-4 py-3 rounded-xl bg-white border border-brand-navy/50 focus:border-brand-navy transition-colors";

// Avisa a Google Tag Manager / GA4, si está disponible
function trackWhatsApp() {
  const w = window as unknown as { dataLayer?: unknown[] };
  if (!Array.isArray(w.dataLayer)) return;
  w.dataLayer.push({
    event: "cta_click",
    channel: "whatsapp",
    source: "footer_cta",
    ts: Date.now(),
  });
}

type ContactFormValues = {
  plan: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  botcheck: boolean;
};

type SendStatus = "idle" | "success" | "error";

const ContactForm = () => {
  const [status, setStatus] = useState<SendStatus>("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {
      plan: "",
      name: "",
      phone: "",
      email: "",
      message: "",
      botcheck: false,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("idle");

    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        throw new Error("Falta configurar WEB3FORMS_ACCESS_KEY");
      }

      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nuevo mensaje de ${data.name} - encodev.site`,
          from_name: "Formulario de encodev.site",
          name: data.name,
          // Web3Forms usa "email" para responder: solo se envía si lo escribieron
          ...(data.email.trim() && { email: data.email.trim() }),
          whatsapp: data.phone.trim() || "No lo dejó",
          servicio: data.plan || "Aún no lo tengo claro",
          message: data.message,
          botcheck: data.botcheck,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? `Error ${response.status}`);
      }

      reset();
      setStatus("success");
    } catch (error) {
      console.error("No se pudo enviar el formulario:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contacto"
      className="px-6 md:px-10 py-20 md:py-28 bg-brand-white border-t border-brand-navy/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-[0.95] mb-6">
            ¿Qué necesita tu negocio?
          </h2>
          <p className="text-brand-navy/80 leading-relaxed">
            Recibe un presupuesto y los siguientes pasos en menos de 48 h. Si
            todavía no sabes qué servicio elegir, escríbelo en el mensaje.
          </p>
          <p className="mt-4 text-sm text-brand-navy/80 leading-relaxed">
            {paymentNote}
          </p>
          <p className="mt-8 font-bold">¿Prefieres escribir directo?</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsApp}
            className="mt-3 inline-block px-8 py-4 bg-brand-orange text-brand-ink font-bold rounded-full hover:bg-brand-navy hover:text-white transition-colors"
          >
            Pedir presupuesto por WhatsApp
          </a>
        </div>

        <form
          id="formulario"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="md:col-span-7 space-y-6"
        >
          <div>
            <label
              htmlFor="plan"
              className={labelClass}
            >
              Servicio de interés
            </label>

            <select
              id="plan"
              {...register("plan")}
              className={fieldClass}
            >
              <option value="">Aún no lo tengo claro</option>
              <option value="Landing page">Landing page · desde S/650</option>
              <option value="Página web">Página web · desde S/1,000</option>
              <option value="Carta digital">
                Carta digital · S/29 al mes o S/290 al año
              </option>
              <option value="Proyecto a medida">
                Proyecto a medida · a cotizar
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="name" className={labelClass}>
              Nombre
            </label>
            <input
              id="name"
              autoComplete="name"
              {...register("name", { required: "Escribe tu nombre" })}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name && "name-error"}
              className={fieldClass}
            />
            <FieldError id="name-error" text={errors.name?.message} />
          </div>

          <fieldset>
            <legend className="text-sm text-brand-navy/80 mb-4">
              Deja tu WhatsApp o tu correo. Con uno basta.
            </legend>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className={labelClass}>
                  WhatsApp
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  {...register("phone", {
                    validate: (phone, { email }) => {
                      if (!phone.trim())
                        return (
                          !!email.trim() || "Escribe tu WhatsApp o tu correo"
                        );
                      return (
                        phone.replace(/\D/g, "").length >= 7 ||
                        "Revisa el número, parece incompleto"
                      );
                    },
                  })}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone && "phone-error"}
                  className={fieldClass}
                />
                <FieldError id="phone-error" text={errors.phone?.message} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Correo
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  {...register("email", {
                    // Al llenar el correo, el WhatsApp deja de ser obligatorio
                    deps: "phone",
                    validate: (email) =>
                      !email.trim() ||
                      /^\S+@\S+\.\S+$/.test(email.trim()) ||
                      "Revisa el correo. Ejemplo: nombre@empresa.com",
                  })}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email && "email-error"}
                  className={fieldClass}
                />
                <FieldError id="email-error" text={errors.email?.message} />
              </div>
            </div>
          </fieldset>

          <div>
            <label htmlFor="message" className={labelClass}>
              Mensaje
            </label>
            <textarea
              id="message"
              {...register("message", {
                required: "Cuenta en una línea qué necesitas",
              })}
              rows={5}
              maxLength={2000}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message && "message-error"}
              className={`${fieldClass} resize-none`}
            />
            <FieldError id="message-error" text={errors.message?.message} />
          </div>

          {/* Trampa para bots: las personas no la ven */}
          <input
            type="checkbox"
            {...register("botcheck")}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange hover:text-brand-ink transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Enviando…" : "Enviar mensaje"}
          </button>

          <div role="status">
            {status === "success" && (
              <p className="font-bold text-brand-navy">
                Mensaje enviado. Recibirás una respuesta en menos de 48 h.
              </p>
            )}
            {status === "error" && (
              <p className="font-bold text-red-700">
                No se pudo confirmar el envío de tu mensaje. Inténtalo de nuevo
                o{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  escribe por WhatsApp
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
