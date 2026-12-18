"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ImagePlus, X } from "lucide-react";
import { trackConversion } from "@/data/tracking";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xdavanak";
const MAX_PHOTOS = 5;
const MAX_EDGE = 2000; // px — phone photos are shrunk to this before upload

// Shrinks a phone photo to a sensible size so uploads are quick on mobile data.
// Falls back to the original file if the browser can't read it (e.g. some HEIC files).
async function shrinkImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

function digitsOnly(v: string) {
  return v.replace(/\D/g, "");
}

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  area: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  area: "",
  message: "",
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => ({
    ...initialState,
    service: searchParams.get("service") ?? "",
  }));
  const [validationError, setValidationError] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [photosDropped, setPhotosDropped] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handlePhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    setPhotos((current) => [...current, ...picked].slice(0, MAX_PHOTOS));
    e.target.value = "";
  }

  async function send(withPhotos: boolean) {
    const data = new FormData();
    data.append("name", form.name);
    data.append("phone", form.phone);
    if (form.email) data.append("email", form.email);
    data.append("area", form.area);
    data.append("service", form.service || "General enquiry");
    data.append("message", form.message);
    if (withPhotos) {
      for (const photo of await Promise.all(photos.map(shrinkImage))) {
        data.append("photos", photo, photo.name);
      }
    } else if (photos.length) {
      data.append("note", `Customer tried to attach ${photos.length} photo(s) but they could not be uploaded.`);
    }
    return fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (e.currentTarget.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value;
    if (honeypot) return;
    if (!form.name || !form.message || digitsOnly(form.phone).length < 10) {
      setValidationError("Please add your name, a phone number we can call you on, and a short message about the job.");
      return;
    }
    setValidationError("");
    setStatus("sending");
    try {
      let res = await send(photos.length > 0);
      // If the photos are refused (e.g. the form plan doesn't allow uploads),
      // send the enquiry without them so it is never lost.
      if (!res.ok && photos.length > 0) {
        res = await send(false);
        if (res.ok) setPhotosDropped(true);
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      trackConversion("form");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-line bg-chalk p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-accent" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight text-ink">
          Thanks, {form.name.split(" ")[0]}
        </h3>
        <p className="mt-2 text-sm text-slate">
          Your enquiry has been noted. We&apos;ll be in touch shortly to talk
          through your job and arrange a free, fixed-price quote.
        </p>
        {photosDropped && (
          <p className="mt-4 text-sm text-ink">
            Your photos didn&apos;t come through, sorry.{" "}
            <a href={siteConfig.whatsappHref} className="font-semibold underline underline-offset-4">
              Send them to us on WhatsApp
            </a>{" "}
            instead.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={100}
            className={inputClasses}
          />
        </Field>
        <Field label="Phone number" required>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="07…"
            className={inputClasses}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email address (optional)">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className={inputClasses}
          />
        </Field>
        <Field label="Postcode or area">
          <input
            type="text"
            name="area"
            value={form.area}
            onChange={handleChange}
            className={inputClasses}
          />
        </Field>
      </div>

      <Field label="What do you need help with?">
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="">General enquiry</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about the job" required>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          maxLength={2000}
          className={inputClasses}
        />
      </Field>

      <div>
        <span className="font-mono text-xs uppercase tracking-wide text-slate">
          Photos of the job (optional, up to {MAX_PHOTOS})
        </span>
        <p className="mt-1 text-xs text-slate">A couple of photos helps us quote faster, often without a visit.</p>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          onChange={handlePhotos}
          className="sr-only"
          id="job-photos"
        />
        {photos.length < MAX_PHOTOS && (
          <label
            htmlFor="job-photos"
            className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-line bg-chalk px-4 py-4 text-sm font-semibold text-ink transition-colors hover:border-accent"
          >
            <ImagePlus className="size-5 text-accent" aria-hidden="true" />
            {photos.length ? "Add more photos" : "Add photos"}
          </label>
        )}
        {photos.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {photos.map((p, i) => (
              <li key={`${p.name}-${i}`} className="flex items-center gap-2 rounded-full border border-line bg-paper py-1 pl-3 pr-1 text-xs text-ink">
                <span className="max-w-[10rem] truncate">{p.name}</span>
                <button
                  type="button"
                  onClick={() => setPhotos((cur) => cur.filter((_, j) => j !== i))}
                  aria-label={`Remove ${p.name}`}
                  className="flex size-6 items-center justify-center rounded-full hover:bg-chalk"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Honeypot field — hidden from real users, catches bots that fill all fields */}
      <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      {validationError && (
        <p className="text-sm font-medium text-accent-dark">{validationError}</p>
      )}
      {status === "error" && (
        <p className="text-sm font-medium text-accent-dark">
          Sorry, something went wrong sending your enquiry. Please call us on{" "}
          <a href={siteConfig.phoneHref} className="underline">{siteConfig.phoneDisplay}</a> or{" "}
          <a href={siteConfig.whatsappHref} className="underline">message us on WhatsApp</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-sm bg-accent px-6 py-3.5 font-semibold text-paper transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (photos.length ? "Sending photos…" : "Sending…") : "Send Enquiry"}
      </button>

      <p className="text-xs text-slate">
        By submitting this form, you agree to our{" "}
        <Link href="/privacy-policy" className="font-medium text-accent underline-offset-4 hover:underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms-and-conditions" className="font-medium text-accent underline-offset-4 hover:underline">
          Terms &amp; Conditions
        </Link>
        .
      </p>
    </form>
  );
}

const inputClasses =
  "mt-1.5 w-full rounded-sm border border-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-slate/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-wide text-slate">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}
