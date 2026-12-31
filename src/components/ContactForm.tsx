"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { paymentNote } from "../data";

// Clave pública de Web3Forms: indica a qué correo llegan los mensajes.
// Se obtiene en https://web3forms.com y puede estar en el código del sitio.
const WEB3FORMS_ACCESS_KEY = "ff1f08df-9201-4108-8e0b-7f8b4c1311d2";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WHATSAPP_URL = "https://wa.me/51931130017";

type ContactFormValues = {
  plan: string;
  name: string;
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
          email: data.email,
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
      id="formulario"
      className="px-6 md:px-10 py-32 bg-brand-white border-t border-brand-navy/10 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky mb-6 flex items-center gap-3">
            <span className="w-12 h-px bg-brand-sky" />
            Formulario
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-[0.95] mb-6">
            Cuéntame qué{" "}
            <span className="text-brand-orange italic">necesitas</span>
          </h2>
          <p className="text-brand-navy/60 leading-relaxed">
            Te respondo en menos de 48 h con un presupuesto y los siguientes
            pasos. Si todavía no sabes qué servicio elegir, dímelo en el
            mensaje.
          </p>
          <p className="mt-4 text-sm text-brand-navy/60 leading-relaxed">
            {paymentNote}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="md:col-span-7 space-y-6"
        >
          <div>
            <label
              htmlFor="plan"
              className="block font-mono text-[10px] uppercase tracking-[0.25em] text-brand-navy/60 mb-2"
            >
              Servicio de interés
            </label>

            <select
              id="plan"
              {...register("plan")}
              className="w-full px-4 py-3 rounded-xl bg-white border border-brand-navy/15 focus:border-brand-navy outline-none transition-colors"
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
            <label
              htmlFor="name"
              className="block font-mono text-[10px] uppercase tracking-[0.25em] text-brand-navy/60 mb-2"
            >
              Nombre
            </label>
            <input
              {...register("name", { required: true })}
              className={`w-full px-4 py-3 rounded-xl bg-white border border-brand-navy/15 focus:border-brand-navy outline-none transition-colors`}
            />
            {errors.name && (
              <p className="text-xs text-brand-orange">
                Este campo es obligatorio
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[10px] uppercase tracking-[0.25em] text-brand-navy/60 mb-2"
            >
              Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              maxLength={255}
              className={`w-full px-4 py-3 rounded-xl bg-white border border-brand-navy/15 focus:border-brand-navy outline-none transition-colors`}
            />
            {errors.email && (
              <p className="text-xs text-brand-orange">
                Este campo es obligatorio
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-[10px] uppercase tracking-[0.25em] text-brand-navy/60 mb-2"
            >
              Mensaje
            </label>
            <textarea
              {...register("message", { required: true })}
              rows={5}
              maxLength={2000}
              className={`w-full px-4 py-3 rounded-xl bg-white border border-brand-navy/15 focus:border-brand-navy outline-none transition-colors resize-none`}
            />
            {errors.message && (
              <p className="text-xs text-brand-orange">
                Este campo es obligatorio
              </p>
            )}
            <div className="flex justify-between mt-2">
              {/* <span className="text-xs text-brand-navy/40 tabular-nums">
                {form.message.length}/2000
              </span> */}
            </div>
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
            className="w-full sm:w-auto px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Enviando…" : "Enviar mensaje"}
          </button>

          <div role="status">
            {status === "success" && (
              <p className="font-bold text-brand-navy">
                Mensaje enviado. Te respondo en menos de 48 h.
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
                  escríbeme por WhatsApp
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
