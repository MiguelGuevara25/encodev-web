/** Mensaje de error de un campo. El campo lo enlaza con aria-describedby. */
export default function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-700">
      {text}
    </p>
  );
}
