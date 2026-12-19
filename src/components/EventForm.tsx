// Etkinlik oluşturma formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createEventAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function EventForm() {
  const [state, formAction, isPending] = useActionState(createEventAction, {
    errors: [],
    values: {},
  });

  return (
    <form action={formAction} className="form" noValidate>
      <label>
        Başlık
        <input name="title" defaultValue={state.values.title} />
      </label>
      <label>
        Açıklama{" "}
        <span className="muted">(isteğe bağlı, en fazla 500 karakter)</span>
        <textarea
          name="description"
          rows={4}
          defaultValue={state.values.description}
        />
      </label>
      <label>
        Tarih
        <input name="date" type="date" defaultValue={state.values.date} />
      </label>
      <label>
        Yer
        <input name="location" defaultValue={state.values.location} />
      </label>
      <label>
        Kontenjan
        <input
          name="capacity"
          type="number"
          defaultValue={state.values.capacity}
        />
      </label>
      <div className="form-actions">
        <button className="button" disabled={isPending}>
          Etkinliği oluştur
        </button>
        <Link href="/">Vazgeç</Link>
      </div>
      <FormErrors errors={state.errors} />
    </form>
  );
}
